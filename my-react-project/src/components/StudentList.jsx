function StudentList() {
    const students = [
        {id: 1, name: "Pearl"},
        {id: 2, name: "Hetshri"},
        {id: 3, name: "Hitarth"},
        {id: 4, name: "Vidhi"}
    ];

    return(
        <div>
            {students.map((students) => (
                <h2 key={students.id}>{students.name}</h2>
            ))}
        </div>
    );
}

export default StudentList;