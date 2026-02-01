// 创建一个page页面
import React from 'react';

const Page: React.FC = () => {
  const obj = null;


  useEffect(() => {
    console.log(obj.name);
  }, [obj]);

  return (
    <div>
      <h1>Page 1</h1>
    </div>
  );
};

export default Page;
