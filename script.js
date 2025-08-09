


const changeButton = document.getElementById('change');
const stopbutton =document.getElementById('Stop');

changeButton.addEventListener('click', () => {
    const interval=setInterval(()=>{

        const color = "123456789abcdef".split("");
        let hex = "#";
      
        for (let i = 0; i < 6; i++) {
          hex += color[Math.floor(Math.random() * color.length)];
        }
      
        document.body.style.backgroundColor = hex;
    },1000)
    stopbutton.addEventListener('click',()=>{
        clearInterval(interval)
    
    })
});
