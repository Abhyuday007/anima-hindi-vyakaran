import os
import pdfplumber

def extract_end_pages(pdf_path, num_pages=3):
    if not os.path.exists(pdf_path):
        return f"File {pdf_path} not found."
    
    text = ""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            total_pages = len(pdf.pages)
            start_page = max(0, total_pages - num_pages)
            for i in range(start_page, total_pages):
                page = pdf.pages[i]
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n\n"
        return text
    except Exception as e:
        return f"Error reading {pdf_path}: {e}"

def main():
    books = [
        "../public/books/class9_sparsh_chap01.pdf",
        "../public/books/class9_sparsh_chap02.pdf",
        "../public/books/class10_sparsh_chap01.pdf",
        "../public/books/class10_sparsh_chap02.pdf"
    ]
    
    with open("extracted_exercises.txt", "w", encoding="utf-8") as f:
        for book in books:
            f.write(f"=== {book} ===\n")
            f.write(extract_end_pages(book))
            f.write("\n\n")
            
    print("Done extracting to extracted_exercises.txt")

if __name__ == "__main__":
    main()
