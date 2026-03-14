import { useEffect, useState } from "react";

function App() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/comments/")
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
      });
  }, []);

  const addComment = async () => {
    if (!newComment.trim()) return;

    const res = await fetch("http://127.0.0.1:8000/api/comments/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: newComment,
        image: "",
      }),
    });

    const data = await res.json();

    setComments((prevComments) => [...prevComments, data]);
    setNewComment("");
  };

  const deleteComment = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/comments/${id}/`, {
      method: "DELETE",
    });

    setComments((prevComments) =>
      prevComments.filter((comment) => comment.id !== id)
    );
  };

  const startEditing = (comment) => {
    setEditingId(comment.id);
    setEditingText(comment.text);
  };

  const saveEdit = async (id) => {
    if (!editingText.trim()) return;

    const res = await fetch(`http://127.0.0.1:8000/api/comments/${id}/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: editingText,
        image: "",
      }),
    });

    const updatedComment = await res.json();

    setComments((prevComments) =>
      prevComments.map((comment) =>
        comment.id === id ? updatedComment : comment
      )
    );

    setEditingId(null);
    setEditingText("");
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <h1>Comments</h1>

      <div style={{ marginBottom: "24px" }}>
        <textarea
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          rows={4}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "10px",
            resize: "vertical",
          }}
        />
        <button
          onClick={addComment}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#111827",
            color: "white",
            cursor: "pointer",
          }}
        >
          Post
        </button>
      </div>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            border: "1px solid #ddd",
            padding: "16px",
            marginBottom: "12px",
            borderRadius: "8px",
            backgroundColor: "#fff",
          }}
        >
          <h3 style={{ marginTop: 0 }}>{comment.author}</h3>

          {editingId === comment.id ? (
            <textarea
              value={editingText}
              onChange={(e) => setEditingText(e.target.value)}
              rows={4}
              style={{
                width: "100%",
                padding: "12px",
                fontSize: "16px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                marginBottom: "10px",
                resize: "vertical",
              }}
            />
          ) : (
            <p>{comment.text}</p>
          )}

          <p>❤️ {comment.likes} likes</p>

          <p style={{ fontSize: "12px", color: "gray" }}>
            {new Date(comment.date).toLocaleString()}
          </p>

          {comment.image && (
            <img
              src={comment.image}
              alt=""
              style={{
                maxWidth: "300px",
                marginTop: "10px",
                display: "block",
                borderRadius: "8px",
              }}
            />
          )}

          <div style={{ marginTop: "10px", display: "flex", gap: "8px" }}>
            {editingId === comment.id ? (
              <>
                <button
                  onClick={() => saveEdit(comment.id)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#111827",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "white",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => startEditing(comment)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "white",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteComment(comment.id)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#dc2626",
                    color: "white",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;