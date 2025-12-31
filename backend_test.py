import requests
import sys
import json
from datetime import datetime, timezone

class TaskManagerAPITester:
    def __init__(self, base_url="https://taskflow-2632.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers)

            success = response.status_code == expected_status
            details = f"Status: {response.status_code}"
            
            if not success:
                details += f", Expected: {expected_status}"
                if response.text:
                    details += f", Response: {response.text[:200]}"

            self.log_test(name, success, details)
            
            if success:
                try:
                    return True, response.json()
                except:
                    return True, response.text
            else:
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_get_categories(self):
        """Test getting categories"""
        success, response = self.run_test("Get Categories", "GET", "categories", 200)
        if success and isinstance(response, list):
            preset_categories = [c for c in response if c.get('is_preset')]
            if len(preset_categories) >= 4:  # Should have Work, Personal, Shopping, Health
                self.log_test("Preset Categories Seeded", True, f"Found {len(preset_categories)} preset categories")
                return True, response
            else:
                self.log_test("Preset Categories Seeded", False, f"Only found {len(preset_categories)} preset categories")
        return success, response

    def test_create_category(self):
        """Test creating a custom category"""
        category_data = {
            "name": f"Test Category {datetime.now().strftime('%H%M%S')}",
            "color": "#FF5733"
        }
        success, response = self.run_test("Create Category", "POST", "categories", 200, category_data)
        if success and response.get('id'):
            return True, response
        return False, {}

    def test_delete_category(self, category_id):
        """Test deleting a category"""
        return self.run_test("Delete Category", "DELETE", f"categories/{category_id}", 200)

    def test_delete_preset_category(self):
        """Test that preset categories cannot be deleted"""
        return self.run_test("Delete Preset Category (Should Fail)", "DELETE", "categories/preset-work", 400)

    def test_get_tasks(self):
        """Test getting tasks"""
        return self.run_test("Get Tasks", "GET", "tasks", 200)

    def test_create_task(self):
        """Test creating a task"""
        task_data = {
            "title": f"Test Task {datetime.now().strftime('%H%M%S')}",
            "description": "This is a test task",
            "status": "todo",
            "priority": "high",
            "due_date": datetime.now(timezone.utc).isoformat()
        }
        success, response = self.run_test("Create Task", "POST", "tasks", 200, task_data)
        if success and response.get('id'):
            return True, response
        return False, {}

    def test_get_task(self, task_id):
        """Test getting a specific task"""
        return self.run_test("Get Task by ID", "GET", f"tasks/{task_id}", 200)

    def test_update_task(self, task_id):
        """Test updating a task"""
        update_data = {
            "title": "Updated Test Task",
            "status": "in_progress",
            "priority": "urgent"
        }
        return self.run_test("Update Task", "PUT", f"tasks/{task_id}", 200, update_data)

    def test_delete_task(self, task_id):
        """Test deleting a task"""
        return self.run_test("Delete Task", "DELETE", f"tasks/{task_id}", 200)

    def test_get_stats(self):
        """Test getting dashboard stats"""
        success, response = self.run_test("Get Stats", "GET", "stats", 200)
        if success and isinstance(response, dict):
            required_fields = ['total', 'todo', 'in_progress', 'done', 'completion_rate']
            missing_fields = [field for field in required_fields if field not in response]
            if not missing_fields:
                self.log_test("Stats Fields Complete", True, f"All required fields present")
                return True, response
            else:
                self.log_test("Stats Fields Complete", False, f"Missing fields: {missing_fields}")
        return success, response

    def test_task_filtering(self):
        """Test task filtering by status, priority, category"""
        filters = [
            ("status=todo", "Filter by Status"),
            ("priority=high", "Filter by Priority"),
            ("status=done&priority=low", "Filter by Multiple Params")
        ]
        
        all_passed = True
        for filter_param, test_name in filters:
            success, _ = self.run_test(test_name, "GET", f"tasks?{filter_param}", 200)
            if not success:
                all_passed = False
        
        return all_passed

def main():
    print("🚀 Starting Task Manager API Tests...")
    print("=" * 50)
    
    tester = TaskManagerAPITester()
    
    # Test basic connectivity
    success, _ = tester.test_root_endpoint()
    if not success:
        print("❌ Cannot connect to API. Stopping tests.")
        return 1

    # Test categories
    print("\n📁 Testing Categories...")
    success, categories = tester.test_get_categories()
    
    # Test creating and deleting custom category
    success, new_category = tester.test_create_category()
    if success:
        category_id = new_category.get('id')
        tester.test_delete_category(category_id)
    
    # Test preset category protection
    tester.test_delete_preset_category()

    # Test tasks
    print("\n📝 Testing Tasks...")
    tester.test_get_tasks()
    
    # Create, read, update, delete task
    success, new_task = tester.test_create_task()
    if success:
        task_id = new_task.get('id')
        tester.test_get_task(task_id)
        tester.test_update_task(task_id)
        tester.test_delete_task(task_id)

    # Test stats
    print("\n📊 Testing Stats...")
    tester.test_get_stats()

    # Test filtering
    print("\n🔍 Testing Filtering...")
    tester.test_task_filtering()

    # Print summary
    print("\n" + "=" * 50)
    print(f"📊 Test Summary: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print(f"⚠️  {tester.tests_run - tester.tests_passed} tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())