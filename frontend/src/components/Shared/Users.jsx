import { EyeInvisibleOutlined, EyeOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Table } from "antd";
import { useState } from "react";
import { toast } from "react-toastify";
import useSWR, { mutate } from "swr";
import fetcher from "../../utils/fetcher";
import http from "../../utils/http";
import { formatDate } from "../../../../backend/src/utils/date";

const {Item} = Form;

const Users = ()=>{
    
    const [transactionForm] = Form.useForm();
    const [edit, setEdit] = useState(null);
    const [modal, setModal] = useState(false);
    const [loading, setLoading] =  useState(false);

    const columns = [
        {
            title: "Role",
            dataIndex: "role",
            key: "role",
            className : "capatalize"
        },
        {
            title: "Fullname",
            dataIndex: "fullName",
            key: "fullname",
            className : "capatalize"
        },
        {
            title: "Mobile",
            dataIndex: "mobile",
            key: "mobile",
            className: "capitalize",
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email",
            className : "capatalize",
        },
        {
            title: "Date",
            dataIndex: "createdAt",
            key: "createdAt",  
            render : (date) => formatDate(date)         
        },
        {
            title: "Status",
            dataIndex: "status",
            key: "status",
            className: "capitalize",
            render:(status) =>(
                status ?
                <Button
                shape="circle"
                icon={<EyeOutlined />}
                />
                :
                <Button
                shape="circle"
                icon={<EyeInvisibleOutlined />}
                />

            )        
        },
        
        
    ]

    const {data: users, error,isLoading} = useSWR(
        "/api/user/get",
        fetcher
    );

    
    // this is code for delete 
    const onDelete = async (id)=>{
        try{
            setLoading(true);
            await http.delete(`/api/transaction/delete/${id}`);
            toast.success("Transaction deleted successfully !");
            mutate("/api/transaction/get");
        }catch(err){
            toast.error(err?.response?.data?.message || err.message);
        }finally{
            setLoading(false);
        }
    }


    return (
        <div>
            <div className="grid">
                <Card
                    title="Transaction List"
                    style={{ overflowX: "auto" }}
                    extra={
                        <div className="mt-2 md:mt-0 flex flex-col md:flex-row gap-3">
                            <Input
                                placeholder="Search by all"
                                prefix={<SearchOutlined />}
                            />
                        </div>   
                    }
                >
                    <Table
                        columns={columns}
                        dataSource={users}
                        scroll={{x: "max-content"}}
                        loading={isLoading}
                    />
                </Card>
            </div>
        </div>
    )
}
export default Users;