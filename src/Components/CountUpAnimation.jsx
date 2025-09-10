import React, { useEffect } from 'react';

const CountUpAnimation = ({ data = [] }) => {
  useEffect(() => {
    const valueDisplays = document.querySelectorAll(".num");
    const interval = 4000;

    valueDisplays.forEach((valueDisplay) => {
      let startValue = 0;
      let endValue = parseInt(valueDisplay.getAttribute("data-val"));
      let duration = (interval / endValue);
      let counter = setInterval(function () {
        startValue += 1;
        valueDisplay.textContent = startValue;
        if (startValue === endValue) {
          clearInterval(counter);
        }
      }, 0.9);
    });
  }, []);

  return (
    <div className="flex justify-around gap-4 absolute  left-1/2 transform -translate-x-1/2 w-4/5 md:w-11/12">
      {data.map((item, index) => (
        <div
          key={index}
          className="p-12 flex justify-between gap-6 items-center bg-[var(--card)] cursor-pointer rounded-lg border-b-4 border-[var(--primary-text)] shadow-2xl transition-transform transform hover:scale-105 duration-300"
        >
          <i className={`${item.icon} text-[var(--primary-text)] text-3xl transform transition-all duration-300 hover:scale-110`} />
          <span className="num text-white text-3xl font-semibold" data-val={item.count}>{'000'}</span>
          <span className="text-[#e0e0e0] text-xl font-light">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const App = () => {
  // Define the data you want to pass to the CountUpAnimation component
  const data = [
    { icon: 'fab fa-twitter', count: '24/7', label: 'Emergency Support' },
    { icon: 'fab fa-facebook-f', count: '1199+', label: 'Homes Protected Annually' },
    { icon: 'fab fa-youtube', count: '90%', label: 'High Success Rate' }
  ];

  return (
    <div className="h-[60vh] bg-[#003723] flex items-center justify-center " 
    style={
      {
        background: 'linear-gradient(191deg, #ffffff, #56f05efc)'
      }
    }>
      {/* Pass the `data` to CountUpAnimation component as a prop */}
      <CountUpAnimation data={data} />
    </div>
  );
};

export default App;
