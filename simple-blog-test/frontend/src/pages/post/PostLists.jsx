import { useState, useEffect } from "react";
import { BrowserRouter as Router, Link } from "react-router-dom";
export default function PostLists() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/posts`);
        if (!response.ok) {
          throw new Error("Lỗi kết nối...");
        }
        const dl = await response.json();
        setData(dl);
      } catch (error) {
        console.log("Lỗi..", error.message);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (slug) => {
    try {
      const deletePost = await fetch(`http://localhost:8080/api/posts/${slug}`, { method: "DELETE" });
      if (!deletePost) {
        alert("Xóa không thành công")
        return;
      }
      alert("Xóa thành công");
      // setData((prevData) => prevData.filter((post) => post.slug !== slug));
    } catch (error) {
      console.log(" LỖI", error.message);
    }
  }

  if (!data) return <div>Đang tải dữ liệu...</div>;
  return (
    <div>
      <ul>
        {data.map((post) => (
          <li key={post.slug}>
            <Link to={`/posts/${post.slug}`}> {post.title}</Link>
          </li>
        ))
        }
      </ul>

    </div>
  );
}
































































{/* <button onClick={() => handleDelete(post.slug)} style={{ marginLeft: 10 }}>
              Xóa bài
            </button> */}
