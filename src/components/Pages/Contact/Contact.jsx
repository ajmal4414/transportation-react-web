import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import Button from '@mui/material/Button'
import {useTheme} from '@mui/material/styles';

const Contact = ()=>{

    const theme = useTheme()


    const ContactBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        margin:theme.spacing(2,0,2,0),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center"
        }
    }))

    const ContactNameBox = styled(Box)(({theme})=>({
        display:"flex",
        gap:theme.spacing(1),
        marginTop:theme.spacing(2),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            
        }
    }))

    const ContactInput = styled("input")(({theme})=>({
        border:"1px solid #F3EDED",
        height:"4vw",
        fontSize:"16px",
        width:"18vw",
        "&::placeholder":{
            fontSize:"16px",
            padding:theme.spacing(1.2)
        },
        [theme.breakpoints.down("sm")]:{
            width:"90vw",
            padding:theme.spacing(2,0),
            marginBottom:6
        }
    }))

    const ContactEmail = styled("input")(({theme})=>({
        width:"20ww",
        margin:theme.spacing(2,0,0,0),
        height:"4vw",
        border:"1px solid #F3EDED",
        "&::placeholder":{
            fontSize:"16px",
            padding:theme.spacing(1.2)
        },
        [theme.breakpoints.down("sm")]:{
            width:"90vw",
            padding:theme.spacing(2,0),
            marginBottom:6
        }
    }))

    const ContactTextArea = styled ("textarea")(({theme})=>({
        border:"1px solid #F3EDED",
        margin:theme.spacing(2,0,0,0),
        "&::placeholder":{
            fontSize:"16px",
            padding:theme.spacing(1.2),
            fontFamily:"sans-serif"
        }
    }))

    const CustomButton = styled(Button)(({theme})=>({
        backgroundColor:"#FFA500",
        color:"#fff",
        border:"1px solid #FFA500",
        padding:theme.spacing(2,9),
        textTransform:"capitalize",
        fontSize:"16px",
        borderRadius:"3px",
        margin:theme.spacing(2,0,0,0),
        "&:hover":{
            backgroundColor:"#B77B15"
        },
        [theme.breakpoints.down("sm")]:{
            width:"90vw"
        }
    }))

    const InfoBox =styled(Box)(({theme})=>({
        backgroundColor:"#fff", 
        height:"65vh",
        margin:theme.spacing(),
        [theme.breakpoints.down("sm")]:{
            width:"90vw",
            height:"auto"
        
        }
        
    }))

    const data = [`34 Street Name, City Name Here, \n United States`]

    return(
        <Box sx={{backgroundColor:"#F3EDED", padding:"40px",
                  [theme.breakpoints.down("sm")]:{
                    display:"flex",
                    flexDirection:"column",

                  }  }}>
            <Typography sx={{color:"#808080", fontFamily:"sans-serif", textTransform:"uppercase", fontSize:"14px",textAlign:"center", fontWeight:"600", pt:7}}>get in touch</Typography>
            <Typography sx={{fontSize:"42px", textAlign:"center",fontFamily:"arial", color:"#FFA500", fontWeight:"500", textTransform:"uppercase" ,my:1,
                            [theme.breakpoints.down("sm")]:{
                                fontSize:"30px"
                            }}}>contact us</Typography>

            <Box sx={{pt:2}}>
                <ContactBox>
                    <form>
                        <ContactNameBox>
                            <ContactInput type ="text" placeholder="First name" required/>
                            <ContactInput type="text" placeholder="First name" required/>
                        </ContactNameBox>
                        <Box sx={{display:"flex", flexDirection:"column"}}>
                            <ContactEmail type="email" placeholder="Email address"  required/>
                            <ContactTextArea  rows="16" type="text" placeholder="Write your message" required/>
                        </Box>
                        <CustomButton>Send Message</CustomButton>
                    </form>
                    <InfoBox sx={{}}>
                    <Box sx={{padding:theme.spacing(6)}}>
                        <Typography sx={{color:"#000", fontSize:"28px", textTransform:"uppercase",
                                        mt:2,mb:3, fontWeight:"500"}}>contact info</Typography>
                        <Typography sx={{color:"#000", fontWeight:"500", fontFamily:"sans-serif",fontSize:"16px"}}>Address:</Typography>
                        {data.map((item)=>(
                            <Typography sx={{color:"#808080", whiteSpace:"pre-line", mt:0.5, mb:2, fontSize:"16px"}}>{item}</Typography>
                        ))}
                      <Typography sx={{color:"#000", fontWeight:"500", fontFamily:"sans-serif", fontSize:"16px"}}>Phone:</Typography>
                      <Typography sx={{color:"#808080", mt:0.5, mb:2, fontSize:"16px"}}>+1 242 4942 290</Typography>

                      <Typography sx={{fontSize:"16px", color:"#000", fontWeight:"500", fontFamily:"sans-serif"}}>Email:</Typography>
                      <Typography sx={{color:"#808080", mt:0.5, mb:2, fontSize:"16px"}}>info@yourdomain.com</Typography>
                      </Box>
                    </InfoBox>
                </ContactBox>
            </Box>
        </Box>
    )
}




export default Contact;