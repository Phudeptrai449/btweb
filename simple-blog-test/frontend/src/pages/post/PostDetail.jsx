import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import Comment from "./comment/Comment";
import { useEffect, useState } from "react";

export default function Post() {
  const { slug } = useParams();
  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/posts/${slug}`);
      if (!response.ok) {
        alert("Lấy ra thất bại");
        return;
      }

      const res = await response.json();
      setData(res);
    } catch (error) {
      console.log("Lỗi:", error.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [slug]);

  

  return (
    <div>
      {data ? (
        <div>
          <h3>{data.title}</h3>
          <p>{data.description}</p>
        </div>
      ) : (
        <p>Không thấy bài viết</p>
      )}

      <Comment slug={slug} />
    </div>
  );
}