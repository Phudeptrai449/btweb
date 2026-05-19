import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
export default function Stats({ user }) {
  const [data, setData] = useState(null);
  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/users`);
      if (!response.ok) {
        alert("Lỗi")
      }
      const dl = await response.json();
      setData(dl);
    } catch (error) {
      console.log("Lỗi..", error.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const responseData = await response.json();
      if (response.ok) {
        alert("Đăng bài thành công");
        fetchData();  //// Gọi lại fetchData để load lại
        reset();
      } else {
        alert(`Thêm thất bại: ${responseData.message}`);
      }
    } catch (error) {
      alert("Lỗi fetch: " + error.message);
    }
  };


  return (
    <div>
      <h2> Stats view </h2>
      <p>Thống kê </p>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="">Fullname: </label>
        <input type="text" {...register("fullname", { required: true })} />
        <br />

        <label htmlFor="">Name: </label>
        <input type="text" {...register("username", { required: true })} />
        <br />


        <label htmlFor="">Pass:</label>
        <input type="text" {...register("password", { required: true })} />
        <br />

        <button> Thêm User </button>
      </form>

      <h2>Hiện thị User</h2>
      {
        data && data.length > 0 ? (
          data.map((user) => (
            <p key={user._id}>{user.fullname}</p>
          ))
        ) : (
          <p>Không có dữ liệu</p>
        )
      }
    </div>
  );
}
