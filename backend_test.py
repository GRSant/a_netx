import requests
import sys
import json
from datetime import datetime

class PXSAPITester:
    def __init__(self):
        # Use the public endpoint from REACT_APP_BACKEND_URL
        self.base_url = "https://marketing-agencia.preview.emergentagent.com/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}" if not endpoint.startswith('http') else endpoint
        test_headers = {'Content-Type': 'application/json'}
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        print(f"   Method: {method}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            response_data = {}
            
            try:
                response_data = response.json() if response.text else {}
            except:
                response_data = {"raw_response": response.text}

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                if response_data:
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Error Response: {response.text[:300]}...")

            test_result = {
                "test_name": name,
                "method": method,
                "url": url,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": response_data,
                "error": None
            }
            self.test_results.append(test_result)
            
            return success, response_data

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            test_result = {
                "test_name": name,
                "method": method,
                "url": url,
                "expected_status": expected_status,
                "actual_status": None,
                "success": False,
                "response_data": {},
                "error": str(e)
            }
            self.test_results.append(test_result)
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "email": "test@pxs.es",
            "phone": "+34600000000",
            "message": "This is a test message for PXS Comunicación website testing."
        }
        
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data=contact_data
        )

    def test_get_contact_messages(self):
        """Test retrieving contact messages"""
        return self.run_test(
            "Get Contact Messages",
            "GET",
            "contact",
            200
        )

    def test_status_check_creation(self):
        """Test status check creation"""
        status_data = {
            "client_name": f"Test Client {datetime.now().strftime('%H%M%S')}"
        }
        
        return self.run_test(
            "Create Status Check",
            "POST",
            "status",
            200,
            data=status_data
        )

    def test_get_status_checks(self):
        """Test retrieving status checks"""
        return self.run_test(
            "Get Status Checks",
            "GET",
            "status",
            200
        )

    def test_get_services(self):
        """Test getting services list"""
        return self.run_test(
            "Get Services",
            "GET",
            "services",
            200
        )

    def test_get_portfolio_items(self):
        """Test getting portfolio items"""
        return self.run_test(
            "Get Portfolio Items", 
            "GET",
            "portfolio",
            200
        )

    def test_create_portfolio_item(self):
        """Test creating a portfolio item"""
        portfolio_data = {
            "title": f"Test Project {datetime.now().strftime('%H%M%S')}",
            "category": "Test Category",
            "image_url": "https://via.placeholder.com/400x300",
            "description": "This is a test portfolio item"
        }
        
        return self.run_test(
            "Create Portfolio Item",
            "POST",
            f"portfolio?title={portfolio_data['title']}&category={portfolio_data['category']}&image_url={portfolio_data['image_url']}&description={portfolio_data['description']}",
            200
        )

    def test_invalid_contact_submission(self):
        """Test invalid contact form submission"""
        invalid_data = {
            "name": "",  # Empty name should fail
            "email": "invalid-email",  # Invalid email
            "message": ""  # Empty message
        }
        
        return self.run_test(
            "Invalid Contact Form Submission",
            "POST",
            "contact",
            422,  # Expecting validation error
            data=invalid_data
        )

def main():
    print("🚀 Starting PXS Comunicación API Testing...")
    print(f"Testing backend API at: https://marketing-agencia.preview.emergentagent.com/api")
    
    tester = PXSAPITester()
    
    # Core API tests
    print("\n=== Core API Tests ===")
    tester.test_root_endpoint()
    
    # Contact form tests
    print("\n=== Contact Form Tests ===")
    tester.test_contact_form_submission()
    tester.test_get_contact_messages()
    tester.test_invalid_contact_submission()
    
    # Status check tests
    print("\n=== Status Check Tests ===")
    tester.test_status_check_creation()
    tester.test_get_status_checks()
    
    # Services tests
    print("\n=== Services Tests ===")
    tester.test_get_services()
    
    # Portfolio tests
    print("\n=== Portfolio Tests ===")
    tester.test_get_portfolio_items()
    tester.test_create_portfolio_item()
    
    # Print summary
    print(f"\n📊 Test Summary:")
    print(f"   Tests Run: {tester.tests_run}")
    print(f"   Tests Passed: {tester.tests_passed}")
    print(f"   Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"   Success Rate: {(tester.tests_passed / tester.tests_run) * 100:.1f}%")
    
    # Print failed tests details
    failed_tests = [test for test in tester.test_results if not test['success']]
    if failed_tests:
        print(f"\n❌ Failed Tests Details:")
        for test in failed_tests:
            error_msg = test.get('error', f"Status {test.get('actual_status', 'Unknown')}")
            print(f"   - {test['test_name']}: {error_msg}")
    
    # Save detailed results
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump({
            'summary': {
                'tests_run': tester.tests_run,
                'tests_passed': tester.tests_passed,
                'success_rate': (tester.tests_passed / tester.tests_run) * 100,
                'timestamp': datetime.now().isoformat()
            },
            'test_results': tester.test_results
        }, f, indent=2)
    
    print(f"\n📁 Detailed results saved to: /app/backend_test_results.json")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())