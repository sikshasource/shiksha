import requests

# Example job search (LinkedIn unofficial via keywords)
keywords = "investment banking fresher india"

print("Searching jobs...\n")

# Dummy job list (replace later with API scraping)
jobs = [
    {"title": "Investment Banking Analyst Intern", "company": "ABC Capital"},
    {"title": "Finance Associate", "company": "XYZ Finance"},
]

for job in jobs:
    print(f"{job['title']} at {job['company']}")

# Resume generator prompt for Ollama
import subprocess

prompt = """Create a professional resume for an investment banking fresher in India with strong skills in finance, Excel, and analysis."""

result = subprocess.run(
    ["ollama", "run", "llama3"],
    input=prompt,
    text=True,
    capture_output=True
)

print("\nGenerated Resume:\n")
print(result.stdout)
