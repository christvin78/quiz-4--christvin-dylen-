"use client";
import { Table, Button, message } from "antd";
import { motion } from "framer-motion";

export default function TableQuiz() {
  const dataSource = [
    { key: 1, name: "Alice", class: "A", score: 85 },
    { key: 2, name: "Bob", class: "B", score: 92 },
    { key: 3, name: "Charlie", class: "A", score: 76 },
    { key: 4, name: "David", class: "C", score: 88 },
    { key: 5, name: "Eva", class: "B", score: 95 },
    { key: 6, name: "Frank", class: "A", score: 67 },
    { key: 7, name: "Grace", class: "C", score: 80 },
    { key: 8, name: "Henry", class: "B", score: 73 },
    { key: 9, name: "Ivy", class: "A", score: 90 },
    { key: 10, name: "Jack", class: "C", score: 85 },
    { key: 11, name: "Kate", class: "B", score: 78 },
    { key: 12, name: "Leo", class: "A", score: 82 },
    { key: 13, name: "Mia", class: "C", score: 89 },
    { key: 14, name: "Noah", class: "B", score: 74 },
    { key: 15, name: "Olivia", class: "A", score: 91 },
  ];

  const handleView = (record) => {
    message.info(`📌 Student: ${record.name} | Score: ${record.score}`);
  };

  const columns = [
    {
      title: "Student Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
      sorter: (a, b) => a.score - b.score,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button type="primary" onClick={() => handleView(record)}>
            View
          </Button>
        </motion.div>
      ),
    },
  ];

  return (
    <div className="table-container">
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        📊 Student Quiz Scores
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={{ pageSize: 5 }}
          bordered
        />
      </motion.div>
    </div>
  );
}
