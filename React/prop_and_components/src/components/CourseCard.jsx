const CourseCard = (CourseData) => {
  return (
    <>
      <div className="border m-3 p-5 rounded">
        <div>CourseCard</div>
        <p>
          <span>Course Name:</span>
          <span>{CourseData.Course.Cname}</span>
        </p>
        <p>
          <span>Duration:</span>
          <span>{CourseData.Course.Cduration}</span>
        </p>
      </div>
    </>
  );
};

export default CourseCard;