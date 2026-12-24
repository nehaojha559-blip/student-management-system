import Navbar from "./Navbar";
import { useEffect, useState } from "react";

function App() {
    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        roll_number: "",
        email: "",
        phone: "",
        course: "",
        address: "",
        date_of_birth: ""
    });
    const [editId, setEditId] = useState(null);
const [isEditing, setIsEditing] = useState(false);
const handleEdit = (student) => {
    setFormData({
        name: student.name,
        roll_number: student.roll_number,
        email: student.email,
        phone: student.phone,
        course: student.course,
        address: student.address,
        date_of_birth: student.date_of_birth
    });

    setEditId(student.id);
    setIsEditing(true);
};
const [search, setSearch] = useState("");
const [course, setCourse] = useState("All");
const [selectedStudent, setSelectedStudent] = useState(null);

    // Students ki list lana
    const fetchStudents = () => {
        fetch("http://127.0.0.1:8000/students/")
            .then((response) => response.json())
            .then((data) => setStudents(data))
            .catch((error) => console.log(error));
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Input ki value handle karna
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Student add karna
    const handleSubmit = (e) => {
        e.preventDefault();

        fetch("http://127.0.0.1:8000/students/",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Student add nahi hua");
                }
                return response.json();
            })
            .then(() => {
                alert("Student Added Successfully!");

                setFormData({
                    name: "",
                    roll_number: "",
                    email: "",
                    phone: "",
                    course: "",
                    address: "",
                    date_of_birth: ""
                });

                fetchStudents();
            })
            .catch((error) => {
                console.log("Error:", error);
                alert("Error! Student add nahi hua.");
            });
    };
   
    const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {

        fetch(`http://127.0.0.1:8000/students/${id}/`, {
            method: "DELETE"
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Delete failed");
                }

                alert("Student Deleted Successfully!");
                fetchStudents();
            })
            .catch((error) => {
                console.log("Error:", error);
            });
    }
};

const handleUpdate = (e) => {
    e.preventDefault();

    fetch(`http://127.0.0.1:8000/students/${editId}/`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("Update failed");
            }
            return response.json();
        })
        .then(() => {
            alert("Student Updated Successfully!");

            setIsEditing(false);
            setEditId(null);

            setFormData({
                name: "",
                roll_number: "",
                email: "",
                phone: "",
                course: "",
                address: "",
                date_of_birth: ""
            });

            fetchStudents();
        })
        .catch((error) => console.log("Error:", error));
};
const filteredStudents = students.filter((student) => {

    const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        String(student.roll_number).toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
        course === "All" ||
        student.course.toLowerCase() === course.toLowerCase();

    return matchesSearch && matchesCourse;
});
    return (
        <div className="min-h-screen bg-slate-100 p-6">
          <Navbar />
            <div className="mx-auto max-w-7xl">

                
                {/* Add Student Form */}
                <div className="mb-8 rounded-xl bg-white p-6 shadow-lg">
                    <h2 className="mb-5 text-xl font-bold text-blue-950">
                        Add New Student
                    </h2>

                    <form onSubmit={isEditing ? handleUpdate : handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            <input name="name" placeholder="Student Name"
                                value={formData.name} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="roll_number" placeholder="Roll Number"
                                value={formData.roll_number} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="email" type="email" placeholder="Email"
                                value={formData.email} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="phone" placeholder="Phone"
                                value={formData.phone} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="course" placeholder="Course"
                                value={formData.course} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="address" placeholder="Address"
                                value={formData.address} onChange={handleChange}
                                required className="rounded-lg border p-3" />

                            <input name="date_of_birth" type="date"
                                value={formData.date_of_birth} onChange={handleChange}
                                required className="rounded-lg border p-3" />
                                <input type="text"
                                placeholder="Search by name or roll number..."
                                value={search}onChange={(e) => setSearch(e.target.value)}
                                className="mb-5 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"/>
                              <select
                                        value={course}
                                        onChange={(e) => setCourse(e.target.value)}
                                        className="mb-5 rounded-lg border p-3"
                                         >
                                        <option value="All">All Courses</option>
                                        <option value="bca">B.CA</option>
                                        <option value="bba">B.BA</option>
                                        <option value="mca">M.CA</option>
                                        <option value="ca">CA</option>
                                        <option value="mcom">M.COM</option>
                                        <option value="ma">MA</option>
                                        <option value="btech">B.TECH</option>
                                        <option value="qa">QA</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <button
                                    type="button"
                                      onClick={() => {

                                          setSearch("");
                                          setCourse("All");
                                      }}
                                      className="mb-5 rounded-lg bg-gray-600 px-5 py-3 text-white hover:bg-gray-700"
                                  >
                                      Reset Filter
                                  </button>
                        </div>

                       <button type="submit"className="mt-5 rounded-lg bg-blue-950 px-6 py-3 font-semibold text-white hover:bg-gray-400">
                        {isEditing ? "Update Student" : "Add Student"}
                        </button>
                    </form>
                </div>
                        <p className="mb-4 text-gray-600">
                          Total Students: {filteredStudents.length}
                      </p>
                {/* Student List */}
                <div className="overflow-x-auto rounded-xl bg-white shadow-lg">
                    <h2 className="p-5 text-xl font-bold text-slate-800">
                        Student List
                    </h2>

                    <table className="w-full text-left">
                        <thead className="bg-blue-950 text-white">
                            <tr>
                                <th className="p-4">ID</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Roll No.</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Phone</th>
                                <th className="p-4">Course</th>
                                 <th className="p-4">Action</th>
                                 

                            </tr>
                        </thead>

                        <tbody>
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="border-b hover:bg-blue-50">
                                    <td className="p-4">{student.id}</td>
                                    <td className="p-4">{student.name}</td>
                                    <td className="p-4">{student.roll_number}</td>
                                    <td className="p-4">{student.email}</td>
                                    <td className="p-4">{student.phone}</td>
                                    <td className="p-4">{student.course}</td>
                                    <td className="p-4">
                                        <button onClick={() => handleEdit(student)}
                                         className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"> Edit</button>
                                        <button
                                            onClick={() => handleDelete(student.id)}
                                            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 ml-2"
                                        >
                                            Delete
                                        </button>
                                        <button
                                          onClick={() => setSelectedStudent(student)}
                                          className="rounded-lg bg-gray-600 px-5 py-2 text-white hover:bg-gray-700">
                                            👁️ View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                       
                    </table>
                     {selectedStudent && (
                              <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                                  <div className="w-96 rounded-xl bg-white p-6 shadow-xl">

                                      <h2 className="mb-4 text-2xl font-bold text-blue-700">
                                          Student Details
                                      </h2>

                                      <p><b>Name:</b> {selectedStudent.name}</p>
                                      <p><b>Roll Number:</b> {selectedStudent.roll_number}</p>
                                      <p><b>Email:</b> {selectedStudent.email}</p>
                                      <p><b>Phone:</b> {selectedStudent.phone}</p>
                                      <p><b>Course:</b> {selectedStudent.course}</p>
                                      <p><b>Address:</b> {selectedStudent.address}</p>
                                      <p><b>Date of Birth:</b> {selectedStudent.date_of_birth}</p>

                                      <button
                                          onClick={() => setSelectedStudent(null)}
                                          className="mt-5 rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600"
                                      >
                                          Close
                                      </button>

                                  </div>
                              </div>
                          )}
                </div>

            </div>
        </div>
    );
}

export default App;