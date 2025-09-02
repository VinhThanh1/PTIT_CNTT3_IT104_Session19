import { useState } from "react";
export default function Bai4() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [nameError, setNameError] = useState("");
    const [emailError, setEmailError] = useState("");

    const ChangeName = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setName(e.target.value)
        if(name == "") {
            setNameError("Truong nay la bat buoc")
            return 
        }
    }

    const ChangeEmail=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setEmail(e.target.value)
        if(!email.includes('@') && email.endsWith(".com")){
            setEmailError("Email khong hop le")
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!nameError && !emailError && name && email) {
            alert("Gửi thành công!");
            setName("");
            setEmail("");
        }
    };

  return (
    <div>
        <h2>Đăng ký thông tin</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="">Họ tên</label>
        <input onChange={ChangeName} type="text" placeholder="nhập họ tên"/>
        <label htmlFor="">Email</label>
        <input onChange={ChangeEmail} type="text" placeholder="example@gmail.com"/>
        <button type="submit">Gửi</button>
      </form>
    </div>
  )
}
