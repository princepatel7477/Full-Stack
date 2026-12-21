const Disply = () => {
  return (
    <div className="flex gap-5 p-5 flex-wrap">

      <div className="w-56 border rounded-lg p-3 shadow-md flex flex-col items-center">
        <img src="/s1.webp" className="w-full h-40 object-contain" />
        <h3 className="text-lg font-bold mt-2">Men Sandals</h3>
        <h4 className="text-green-600 font-bold">₹299</h4>
      </div>

      <div className="w-56 border rounded-lg p-3 shadow-md flex flex-col items-center">
        <img src="/s2.webp" className="w-full h-40 object-contain" />
        <h3 className="text-lg font-bold mt-2">Men Slippers</h3>
        <h4 className="text-green-600 font-bold">₹399</h4>
      </div>

      <div className="w-56 border rounded-lg p-3 shadow-md flex flex-col items-center">
        <img src="/s3.jpg" className="w-full h-40 object-contain" />
        <h3 className="text-lg font-bold mt-2">Women Slippers</h3>
        <h4 className="text-green-600 font-bold">₹399</h4>
      </div>

      <div className="w-56 border rounded-lg p-3 shadow-md flex flex-col items-center">
        <img src="/s4.webp" className="w-full h-40 object-contain" />
        <h3 className="text-lg font-bold mt-2">Casual Sandals</h3>
        <h4 className="text-green-600 font-bold">₹449</h4>
      </div>

    </div>
  );
};

export default Disply;