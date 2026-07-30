from pathlib import Path

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

DOCS_PATH = "docs"
DB_PATH = "chroma_db"

documents = []

for pdf in Path(DOCS_PATH).glob("*.pdf"):
    print(f"Loading {pdf.name}")
    loader = PyPDFLoader(str(pdf))
    documents.extend(loader.load())

print(f"Loaded {len(documents)} pages.")

splitter = RecursiveCharacterTextSplitter(
    chunk_size=700,
    chunk_overlap=150
)

chunks = splitter.split_documents(documents)

print(f"Created {len(chunks)} chunks.")

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma.from_documents(
    chunks,
    embeddings,
    persist_directory=DB_PATH
)

print("Knowledge Base Created Successfully!")