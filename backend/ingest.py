from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
import os

DOCUMENTS_PATH = "../data/documents"

documents = []

for file in os.listdir(DOCUMENTS_PATH):

    if file.endswith(".pdf"):

        pdf_path = os.path.join(
            DOCUMENTS_PATH,
            file
        )

        loader = PyPDFLoader(pdf_path)

        documents.extend(
            loader.load()
        )

print(
    f"Loaded {len(documents)} pages"
)

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=100
)

chunks = splitter.split_documents(
    documents
)

print(
    f"Created {len(chunks)} chunks"
)

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma.from_documents(
    chunks,
    embeddings,
    persist_directory="../chroma_db"
)

print(
    "ChromaDB created successfully"
)