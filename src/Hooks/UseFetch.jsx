import { useEffect, useState } from "react";

export const useFetch = (api) => {
    const [data, setData] = useState([]); 
     const [loading, setLoading] = useState(true);
    useEffect(() => {
         

     const fetchData = async (url) => {
        try {
            const req = await fetch(url);
            const result = await req.json();
            setData(result) 
            setLoading(false);
     

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    fetchData(api);
}, [api]);

    return { data, loading };



}