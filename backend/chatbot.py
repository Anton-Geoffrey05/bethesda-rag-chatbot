from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_ollama import OllamaLLM

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma(
    persist_directory="../chroma_db",
    embedding_function=embeddings
)

llm = OllamaLLM(
    model="qwen2.5:3b"
)

def ask_bethesda(question):

    docs = db.similarity_search(
        question,
        k=4
    )

    context = "\n\n".join(
        [doc.page_content for doc in docs]
    )

    prompt = f"""
You are Bethesda AI.

You are a multilingual rural healthcare assistant.

Answer ONLY using the context below.

If the answer is not available,
say:

'The information is not available in the knowledge base.'

Context:
{context}

Question:
{question}

Answer:
"""

    response = llm.invoke(
        prompt
    )

    return response

if __name__ == "__main__":

    while True:

        question = input(
            "\nAsk Bethesda: "
        )

        if question.lower() == "exit":
            break

        answer = ask_bethesda(
            question
        )

        print("\nBethesda AI:\n")
        print(answer)