import CourseCard from "../components/CourseCard";
import StudentDetails from "../components/StudentDetails.jsx";

const Home = () => {
  const RSTCourse = {
    Cname: "Java Full Stack Develoepment",
    Cduration: " 200 hrs Total 2 Hours daily",
  };

  return (
    <>
      <div>This is Home Page</div>
      <StudentDetails Name="ABCD" Age="24" />
      <StudentDetails Name="FGHI" Age="22" />
      <StudentDetails Name="JKLM" Age="23" />
      
      <CourseCard Course={RSTCourse} />
    </>
  );
};

export default Home;