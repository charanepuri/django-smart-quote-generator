from django.test import TestCase
from django.urls import reverse

from .views import CURATED_QUOTES


class HomeViewTests(TestCase):
    """Tests for the main quote generator page."""

    def test_home_page_renders_successfully(self):
        response = self.client.get(reverse('index'))

        self.assertEqual(response.status_code, 200)
        self.assertTemplateUsed(response, 'quotes/index.html')

    def test_home_page_contains_expected_elements_and_static_assets(self):
        response = self.client.get(reverse('index'))

        self.assertContains(response, 'id="quote"')
        self.assertContains(response, 'id="author"')
        self.assertNotContains(response, 'id="quote-count"')
        self.assertNotContains(response, 'id="favorite-status"')
        self.assertNotContains(response, 'Save Favorite')
        self.assertNotContains(response, 'saveQuote()')
        self.assertContains(response, 'id="prev-btn"')
        self.assertContains(response, 'id="generate-btn"')
        self.assertContains(response, 'id="dark-mode-btn"')
        self.assertContains(response, 'id="dark-mode-label"')
        self.assertContains(response, 'downloadQuoteCard()')
        self.assertContains(response, 'shortcut-hint')
        self.assertContains(response, 'quotes/style.css')
        self.assertContains(response, 'quotes/script.js')
        self.assertContains(response, 'Smart%20Quote%20Generator.png')
        self.assertContains(response, 'Meet Smart Quote Generator')
        self.assertContains(response, 'What is Smart Quote Generator?')
        self.assertContains(response, 'Technology Stack')
        self.assertContains(response, 'Charan Teja Epuri')
        self.assertContains(response, 'https://github.com/charanepuri/django-smart-quote-generator')
        self.assertContains(response, 'https://drive.google.com/file/d/1U4-_Wd5CGDeLSvkLILivz8uRg6nU-Q0C/view?usp=sharing')
        self.assertContains(response, 'https://portfolio-site-django.onrender.com/')
        self.assertContains(response, 'rel="noopener noreferrer"')


class QuoteApiTests(TestCase):
    """Tests for the local curated quote fallback API."""

    def test_random_quote_api_returns_valid_json(self):
        response = self.client.get(reverse('random_quote_api'))

        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertIn('quote', payload)
        self.assertIn('author', payload)
        self.assertEqual(payload['source'], 'local')
        self.assertTrue(payload['quote'])

    def test_random_quote_api_respects_exclude_parameter(self):
        excluded = CURATED_QUOTES[0]['quote']
        response = self.client.get(reverse('random_quote_api'), {'exclude': excluded})

        self.assertEqual(response.status_code, 200)
        self.assertNotEqual(response.json()['quote'], excluded)

    def test_random_quote_api_rejects_post(self):
        response = self.client.post(reverse('random_quote_api'))

        self.assertEqual(response.status_code, 405)
