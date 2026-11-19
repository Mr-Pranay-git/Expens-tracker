import { DeleteOutlined, EditOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Modal, Popconfirm, Select, Table } from "antd";
import { useState } from "react";
import { toast } from "react-toastify";

const {Item} = Form;

const Transactions = ()=>{
    
    const [transactionForm] = Form.useForm();
    const [edit, setEdit] = useState(null);
    const [modal, setModal] = useState(false);
    const [loading, setLoading] =  useState(false);

    const columns = [
        {
            title: "Transaction Type",
            dataIndex: "transactionType",
            key: "transactionType",
            className : "capatalize"
        },
        {
            title: "Title",
            dataIndex: "title",
            key: "title",
            className: "capitalize",
        },
        {
            title: "Amount",
            dataIndex: "amount",
            key: "amount",
            className : "capatalize",
        },
        {
            title: "Payment Method",
            dataIndex: "paymentMethod",
            key: "paymentMethod",
            className: "capitalize"
        },
        {
            title: "Notes",
            dataIndex: "notes",
            key: "notes",
            className: "capitalize"            
        },
        {
            title: "Date",
            dataIndex: "crreatedAt",
            key: "crreatedAt",           
        },
        {
            title: "Action",
            key: "action",
            fixed: "right",
            render: (_, obj)=>(
                <div className="flex gap-1">
                    <Popconfirm
                    title="Are you sure ?"
                    description="Once you update, You can also re-update"
                    onCancel={()=> toast.info("No Change occur !")}
                    // onConfirm={() => onEditTransaction(obj)}
                    >
                        <Button
                            type="text"
                            className="bg-green-100! text-green-500"
                            icon={<EditOutlined />}
                        />
                    </Popconfirm>
                    <Popconfirm
                        title="Are you sure"
                        description="Once you deleted, you can re-store"
                        onCancel={()=> toast.info("Your data is safe !")}
                        // onConfirm={()=> onDelete(obj._id)}
                    >
                        <Button 
                            type="text"
                            className="bg-rose-100 text-rose-500"
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>

                </div>
            )
        }
        
    ]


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
                            <Button
                                type="text"
                                className="font-bold! bg-blue-500! text-white!"
                                onClick={()=>setModal(true)}
                            >
                                Add new transactions
                            </Button>
                        </div>   
                    }
                >
                    <Table
                        columns={columns}
                        dataSource={[{},{}]}
                        scroll={{x: "max-content"}}
                    />
                </Card>
            </div>
            <Modal
            open={modal}
            onCancel={()=> setModal(false)}
            title="Add new transaction"
            footer={null}
            >
                <Form
                layout="vertical"
                form={transactionForm}
                >
                    <div className="grid md:grid-cols-2 gap-x-3">
                        <Item
                            label="Transaction Type"
                            name= "transaction Type"
                            rules={[{required: true}]}
                        >
                            <Select
                                placeholder="Transaction Type"
                                options={[
                                    {label: "CR", value: "cr"},
                                    {label: "DR", vlaue: "dr"},
                                ]}
                            />
                            
                        </Item>
                        <Item
                            label="Amount"
                            name= "amount"
                            rules={[{required: true}]}
                        >
                            <Input placeholder="Enter amount" type="number" />
                        </Item>
                        <Item
                            label="Title"
                            name="title"
                            rules={[{required: true}]}
                        >
                            <Input placeholder="Enter title" />
                        </Item>
                        <Item
                            label="Payment Method"
                            name= "paymentMethod"
                            rules={[{required: true}]}
                        >
                            <Select
                                placeholder="Payment Method"
                                options={[
                                    {label: "Cash", value: "cash"},
                                    {label: "Online", vlaue: "online"},
                                ]}
                            />
                            
                        </Item>
                    </div>
                    <Item
                        label="Notes"
                        name="notes"
                        rules={[{required: true}]}
                    >
                        <Input.TextArea placeholder="potaot, tomato, etc" />
                    </Item>
                    <Item>
                        <Button 
                            loading={loading}
                            type="text"
                            htmlType="submit"
                            className="font-semibold text-white! bg-blue-500!"
                        >
                            Submit
                        </Button>
                    </Item>
                </Form>

            </Modal>
        </div>
    )
}
export default Transactions;