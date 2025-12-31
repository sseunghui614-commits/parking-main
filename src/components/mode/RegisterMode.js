import { useState } from "react";
import { useParking } from "../../contexts/ParkingContext";

const RegisterMode = () => {
    // const [carNum, setcarNum ]= useState('');
    // const [ownerName, setOwnerName] = useState('');
    // const [phone, setPhone] = useState('');
    // const [type, setType] = useState('VISITOR');
    const {fetchRegisterMode} = useParking();
    const [form, setForm] = useState({
        carNum:'',
        ownerName:'',
        phone:'',
        type:"VISITOR"
    });
    const handleChange = (e)=>{
        const item = {...form, [e.target.name]:e.target.value}
        setForm(item); //항상 새값을 넣어줘야함
    }
    const handleSubmit = (e)=>{
        e.preventDefault();
        fetchRegisterMode(form);
    }
    return (
        <form className="register-mode" onSubmit={handleSubmit}>
            <h3>차량등록</h3>
            <div>
                <input
                    name="carNum"
                    placeholder="차량번호 (예:12가 3456)"
                    value={form.carNum}
                    onChange={handleChange}
                />
                <input
                    name="ownerName"
                    placeholder="이름"
                    value={form.ownerName}
                    onChange={handleChange}
                />
                <input
                    name="phone"
                    placeholder="연락처"
                    value={form.phone}
                    onChange={handleChange}
                />
                <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                >
                    <option value="VISITOR">1일방문</option>
                    <option value="SEASON">1개월정기</option>
                </select>
                <button type="submit">등록</button>
            </div>
        </form>
    )
}

export default RegisterMode