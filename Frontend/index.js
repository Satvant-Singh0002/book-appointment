document.getElementById("bookingForm").addEventListener("submit",async(e)=>{
    e.preventDefault();

    const user_name=document.getElementById('name').value;
    const email=document.getElementById('email').value;
    const phone=document.getElementById('phone').value;

    try{
        const response=await fetch("http://localhost:3000/api/book",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({user_name,email,phone})
        });
        const data = await response.text();
        console.log(data);
           document.getElementById("bookingForm").reset();
    }catch(error){
        console.log(error);
    }

})