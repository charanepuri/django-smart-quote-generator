import random

from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_GET

CURATED_QUOTES = (
    {
        'quote': 'Simplicity is the soul of efficiency.',
        'author': 'Austin Freeman',
    },
    {
        'quote': 'The best way to predict the future is to create it.',
        'author': 'Peter Drucker',
    },
    {
        'quote': 'Programs must be written for people to read, and only incidentally for machines to execute.',
        'author': 'Harold Abelson',
    },
    {
        'quote': 'Do not wait to strike till the iron is hot; make it hot by striking.',
        'author': 'William Butler Yeats',
    },
    {
        'quote': 'Small daily improvements over time lead to stunning results.',
        'author': 'Robin Sharma',
    },
    {
        'quote': 'First, solve the problem. Then, write the code.',
        'author': 'John Johnson',
    },
    {
        'quote': 'Quality is not an act, it is a habit.',
        'author': 'Aristotle',
    },
    {
        'quote': 'It does not matter how slowly you go as long as you do not stop.',
        'author': 'Confucius',
    },
    {
        'quote': 'Clarity precedes mastery.',
        'author': 'Robin Sharma',
    },
    {
        'quote': 'Well begun is half done.',
        'author': 'Aristotle',
    },
)


def home(request):
    """Render the main Smart Quote Generator page."""
    return render(request, 'quotes/index.html')


@require_GET
def random_quote_api(request):
    """Return a random curated quote as JSON fallback."""
    exclude = request.GET.get('exclude', '').strip()
    candidates = [item for item in CURATED_QUOTES if item['quote'] != exclude] or list(CURATED_QUOTES)
    selected = random.choice(candidates)
    return JsonResponse({
        'quote': selected['quote'],
        'author': selected['author'],
        'source': 'local',
    })
