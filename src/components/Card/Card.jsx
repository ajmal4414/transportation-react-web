import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import welcome1 from '../../assets/welcome1.jpg';
import welcome2 from '../../assets/welcome2.jpg';
import welcome3 from '../../assets/welcome3.jpg';

const Card = ()=>{


       const welcome_data = [
            {
                id:1,
                title:"sea freight",
                text:"Far far away, behind the word mountains,\n far from the countries Vokalia\n and Consonantia.",
                img:welcome1
            },
            {
                id:2,
                title:"air freight",
                text:"Far far away, behind the word mountains,\n far from the countries Vokalia\n and Consonantia.",
                img:welcome2
            },
            {
                id:3,
                title:"package forwarding",
                text:"Far far away, behind the word mountains,\n far from the countries Vokalia\n and Consonantia.",
                img:welcome3
            
            }
    ]

    const WelcomeBox = styled(Box) (({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        alignItems:"center",
        margin:"0 auto",
        width:"85%",
        
    }))
    
    const WelcomeCardImage = styled("img")(({theme})=>({
        height:"14rem",
        width:"21rem",
        borderRadius:"3px",
        objectFit:"cover",
        "&:hover":{
            transform:"translateY(-7px)",
            transition:"transform 0.3s ease-in-out"
        }
    
    }))

    return(

                <WelcomeBox>
        {
            welcome_data.map((item,id)=>(
                <Box sx={{}} key={id}>
                <Box>
                    <WelcomeCardImage src={item.img} alt={item.title} />
                </Box>
                <Box sx={{my:3}}>
                    <Typography variant="body2" sx={{textAlign:"center", color:"#FF9933", fontSize:"20px", 
                                    textTransform:"uppercase", fontWeight:600, lineHeight:"", fontFamily:""}}>
                    {item.title}
                    </Typography>
                    <Typography sx={{whiteSpace:"pre-line", fontSize:"16px",textAlign:"center", my:1, color:"#808080"}}>
                    {item.text}
                    </Typography>
                </Box>
            </Box>
            ))
        }
          
        </WelcomeBox>
    )
}

export default Card