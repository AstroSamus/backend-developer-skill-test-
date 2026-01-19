const asyncHandler = require("express-async-handler");
const { getAllStudents, addNewStudent, getStudentDetail, setStudentStatus, updateStudent } = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
    const { name, className, section, roll } = req.query;

    const payload = {
        name,
        className,
        section,
        roll: Number(roll),
    };

    const students = await getAllStudents(payload);
    res.status(200).json(students);
});

const handleAddStudent = asyncHandler(async (req, res) => {
    const { name, email } = req.body;
    const payload = { name, email };
    const message = await addNewStudent(payload);
    res.json(message);
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const {
        name,
        email,
        gender,
        phone,
    } = req.body;

    const payload = {
        userId: Number(id),
        name,
        email,
        gender,
        phone,
    };
    
    const result = await updateStudent(payload);
    res.status(200).json(result);

});

//get method
const handleGetStudentDetail = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const student = await getStudentDetail(Number(id));
    res.status(200).json(student);
});

//post
const handleStudentStatus = asyncHandler(async (req, res) => {
    
  const { id } = req.params;
  const { status } = req.body;
  const reviewerId = req.user?.id;

  const result = await setStudentStatus({
    userId: Number(id),
    reviewerId,
    status
  });

  res.status(200).json(result);

});

module.exports = {
    handleGetAllStudents,
    handleGetStudentDetail,
    handleAddStudent,
    handleStudentStatus,
    handleUpdateStudent,
};
