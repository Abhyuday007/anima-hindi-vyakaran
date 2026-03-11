import os
import requests
from concurrent.futures import ThreadPoolExecutor

BASE_URL = "https://ncert.nic.in/textbook/pdf/"
OUTPUT_DIR = "../public/books"

# Define textbook codes and approximate max chapters just to be safe
BOOKS = {
    # Class 9
    "class9_kshitij": {"code": "ihkt1", "max_chapters": 17},
    "class9_kritika": {"code": "ihkr1", "max_chapters": 5},
    "class9_sparsh": {"code": "ihsp1", "max_chapters": 15},
    "class9_sanchayan": {"code": "ihsy1", "max_chapters": 6},
    # Class 10
    "class10_kshitij": {"code": "jhkt1", "max_chapters": 17},
    "class10_kritika": {"code": "jhkr1", "max_chapters": 5},
    "class10_sparsh": {"code": "jhsp1", "max_chapters": 17},
    "class10_sanchayan": {"code": "jhsy1", "max_chapters": 3},
}

os.makedirs(OUTPUT_DIR, exist_ok=True)

def download_chapter(book_name, code, chapter_num):
    chapter_str = f"{chapter_num:02d}"
    url = f"{BASE_URL}{code}{chapter_str}.pdf"
    output_path = os.path.join(OUTPUT_DIR, f"{book_name}_chap{chapter_str}.pdf")
    
    if os.path.exists(output_path):
        print(f"Skipping {output_path}, already exists.")
        return True

    headers = {"User-Agent": "Mozilla/5.0"}
    try:
        response = requests.get(url, headers=headers, stream=True, timeout=15)
        if response.status_code == 200:
            with open(output_path, 'wb') as f:
                for chunk in response.iter_content(1024):
                    f.write(chunk)
            print(f"Downloaded: {book_name} Chapter {chapter_str}")
            return True
        elif response.status_code == 404:
            # 404 means chapter probably doesn't exist
            return False
        else:
            print(f"Failed to download from {url} - Status: {response.status_code}")
            return False
    except Exception as e:
        print(f"Error downloading {url}: {e}")
        return False

def download_book(book_name, info):
    print(f"Starting downloads for {book_name}...")
    for ch in range(1, info["max_chapters"] + 1):
        success = download_chapter(book_name, info["code"], ch)
        if not success:
            # Maybe the chapters ended early
            print(f"{book_name} seems to end before chapter {ch} (or failed to download).")
            # We don't break because sometimes NCERT skips a chapter number layout-wise
            pass

def main():
    print("Beginning NCERT book downloads...")
    with ThreadPoolExecutor(max_workers=4) as executor:
        for book_name, info in BOOKS.items():
            executor.submit(download_book, book_name, info)

if __name__ == "__main__":
    main()
