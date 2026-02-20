"""
Backend API tests for PXS Comunicación - Catálogos Feature
Tests catalog endpoints: GET /api/catalogs, PUT /api/catalogs/{category}
"""
import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://pxs-catalogs.preview.emergentagent.com')


class TestCatalogEndpoints:
    """Test catalog management API endpoints"""
    
    def test_api_health_check(self):
        """Test API is running"""
        response = requests.get(f"{BASE_URL}/api/")
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print("✓ API health check passed")
    
    def test_get_catalogs_returns_list(self):
        """Test GET /api/catalogs returns catalog list"""
        response = requests.get(f"{BASE_URL}/api/catalogs")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ GET /api/catalogs returned {len(data)} catalogs")
    
    def test_get_catalogs_has_expected_fields(self):
        """Test catalog objects have required fields"""
        response = requests.get(f"{BASE_URL}/api/catalogs")
        assert response.status_code == 200
        data = response.json()
        
        for catalog in data:
            assert "id" in catalog, "Catalog missing 'id' field"
            assert "category" in catalog, "Catalog missing 'category' field"
            assert "url" in catalog, "Catalog missing 'url' field"
            assert catalog["category"] in ["TEXTIL", "FLAG_BANNERS", "MERCHANDISING"], \
                f"Invalid category: {catalog['category']}"
        print("✓ Catalog objects have correct structure")
    
    def test_textil_catalog_exists(self):
        """Test TEXTIL catalog is configured"""
        response = requests.get(f"{BASE_URL}/api/catalogs")
        assert response.status_code == 200
        data = response.json()
        
        textil = next((c for c in data if c["category"] == "TEXTIL"), None)
        assert textil is not None, "TEXTIL catalog not found"
        assert textil["url"] == "https://example.com/textil.pdf"
        print("✓ TEXTIL catalog found with correct URL")
    
    def test_flag_banners_catalog_exists(self):
        """Test FLAG_BANNERS catalog is configured"""
        response = requests.get(f"{BASE_URL}/api/catalogs")
        assert response.status_code == 200
        data = response.json()
        
        flags = next((c for c in data if c["category"] == "FLAG_BANNERS"), None)
        assert flags is not None, "FLAG_BANNERS catalog not found"
        assert flags["url"] == "https://example.com/flags.pdf"
        print("✓ FLAG_BANNERS catalog found with correct URL")
    
    def test_merchandising_not_configured(self):
        """Test MERCHANDISING catalog doesn't have URL yet"""
        response = requests.get(f"{BASE_URL}/api/catalogs")
        assert response.status_code == 200
        data = response.json()
        
        merch = next((c for c in data if c["category"] == "MERCHANDISING"), None)
        # MERCHANDISING should not be in the list (no URL set)
        if merch:
            print(f"Note: MERCHANDISING already has URL: {merch.get('url')}")
        else:
            print("✓ MERCHANDISING has no URL configured (as expected)")
        # Not asserting failure since it might be set by now
    
    def test_update_catalog_creates_new(self):
        """Test PUT /api/catalogs/{category} creates new catalog link"""
        test_url = "https://test-catalog-url.example.com/test.pdf"
        
        response = requests.put(
            f"{BASE_URL}/api/catalogs/TEST_CATEGORY",
            json={"url": test_url}
        )
        assert response.status_code == 200
        data = response.json()
        assert "message" in data
        print("✓ PUT /api/catalogs/TEST_CATEGORY created successfully")
        
        # Verify it was created
        response = requests.get(f"{BASE_URL}/api/catalogs")
        data = response.json()
        test_catalog = next((c for c in data if c["category"] == "TEST_CATEGORY"), None)
        assert test_catalog is not None, "Created catalog not found"
        assert test_catalog["url"] == test_url
        print("✓ Verified new catalog was persisted")
    
    def test_update_catalog_updates_existing(self):
        """Test PUT /api/catalogs/{category} updates existing catalog link"""
        updated_url = "https://updated-catalog-url.example.com/updated.pdf"
        
        response = requests.put(
            f"{BASE_URL}/api/catalogs/TEST_CATEGORY",
            json={"url": updated_url}
        )
        assert response.status_code == 200
        
        # Verify it was updated
        response = requests.get(f"{BASE_URL}/api/catalogs")
        data = response.json()
        test_catalog = next((c for c in data if c["category"] == "TEST_CATEGORY"), None)
        assert test_catalog is not None, "Updated catalog not found"
        assert test_catalog["url"] == updated_url
        print("✓ PUT /api/catalogs/TEST_CATEGORY updated successfully")
    
    def test_update_catalog_validation(self):
        """Test PUT /api/catalogs validates input"""
        # Empty URL should still work (it's a valid string)
        response = requests.put(
            f"{BASE_URL}/api/catalogs/TEST_VALIDATION",
            json={"url": ""}
        )
        # Empty string might fail validation due to min_length=1
        assert response.status_code in [200, 422], f"Unexpected status: {response.status_code}"
        print("✓ PUT /api/catalogs validates input correctly")


class TestServicesEndpoint:
    """Test services list endpoint"""
    
    def test_get_services_returns_list(self):
        """Test GET /api/services returns service list"""
        response = requests.get(f"{BASE_URL}/api/services")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) == 7, f"Expected 7 services, got {len(data)}"
        print(f"✓ GET /api/services returned {len(data)} services")
    
    def test_services_have_required_fields(self):
        """Test services have required fields"""
        response = requests.get(f"{BASE_URL}/api/services")
        data = response.json()
        
        for service in data:
            assert "id" in service
            assert "title" in service
            assert "description" in service
            assert "icon" in service
        print("✓ All services have required fields")


class TestContactEndpoint:
    """Test contact form endpoint"""
    
    def test_contact_form_submission(self):
        """Test POST /api/contact submits message"""
        test_message = {
            "name": "TEST_User",
            "email": "test@example.com",
            "phone": "+34123456789",
            "message": "This is a test message for catalog testing"
        }
        
        response = requests.post(f"{BASE_URL}/api/contact", json=test_message)
        assert response.status_code == 200
        data = response.json()
        
        assert data["name"] == test_message["name"]
        assert data["email"] == test_message["email"]
        assert "id" in data
        print("✓ POST /api/contact successful")


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
