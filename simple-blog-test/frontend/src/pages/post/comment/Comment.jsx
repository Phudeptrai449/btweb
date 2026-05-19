import { useEffect, useState } from "react";

export default function Comment({ slug }) {
  const [data, setData] = useState([]);
  const [newComment, setNewComment] = useState("");
  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${slug}/comment`);
      if (!response.ok) {
        console.log("Lỗi lấy comment");
        return;
      }
      const res = await response.json();
      setData(res);
    } catch (error) {
      console.log("Lỗi..", error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [slug]);
  
  const handleDeleteComment = async (commentId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/posts/${slug}/comment/${commentId}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        console.log("Xóa comment thất bại");
        return;
      }

      fetchData();
    } catch (error) {
      console.log("Lỗi xóa comment:", error.message);
    }
  };
  const handleAddComment = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${slug}/comment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: newComment,
        }),
      });
      if (!response.ok) {
        console.log("Thêm comment thất bại");
        return;
      }
      setNewComment("");
      fetchData();
    } catch (error) {
      console.log("Lỗi thêm comment:", error.message);
    }
  };


  return (
    <div>
      <h3>Comment</h3>
      <div>
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button onClick={handleAddComment}>Thêm</button>
      </div>

      {data.length > 0 ? (
        data.map((cmt) => (
          <div>
              <div>
                <p>{cmt.content}</p>
                {/* <button onClick={() => handleDeleteComment(cmt._id)}> Xóa </button> */}
              </div>
            
          </div>
        ))
      ) : (
        <p>Chưa có comment nào</p>
      )}
    </div>
  );
}