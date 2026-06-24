export const fetchData = async  (url:string)=>{
    const response = await fetch(url);
    if(!response.ok){
        throw new Error(`Response status: ${response.status}`);
    }
    const data = await response.json();
    console.log('Data: ', data)
    return data;
}