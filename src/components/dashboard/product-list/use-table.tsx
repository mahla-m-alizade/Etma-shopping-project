/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";

const calculateRange = (data:any, rowsPerPage:any) => {
    const range = [] as any;
    const num = Math.ceil(data.length / rowsPerPage);
    for (let i = 1; i <= num; i++) {
      range.push(i);
    }
    return range;
  };
  
  const sliceData = (data:any, page:any, rowsPerPage:any) => {
    return data.slice((page - 1) * rowsPerPage, page * rowsPerPage);
  };

  const useTable = (data:any, page:any, rowsPerPage:any) => {
    const [tableRange, setTableRange] = useState<any>([]);
    const [slice, setSlice] = useState<any>([]);
  
    useEffect(() => {
      const range = calculateRange(data, rowsPerPage);
      setTableRange([...range]);
  
      const slice = sliceData(data, page, rowsPerPage);
      setSlice([...slice]);
    }, [data, page, rowsPerPage]);
  
    return { slice, range: tableRange,setSlice };
  };
  
  export default useTable;