import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from "@mui/system";
import {TextField} from '@mui/material';
import {Button} from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import {useTheme} from '@mui/material/styles';
import {useNavigate} from 'react-router-dom';
import {Link} from 'react-router-dom';
const Footer =()=>{

    const navigate = useNavigate()

    const theme = useTheme()

    const CustomBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        width:"100%",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            textAlign:"center",
           

        }
    }))

    const FooterLink = styled("span")(({theme})=>({
        whiteSpace:"pre-line",
        color:"#fff",
        fontFamily:"verdana",
        fontSize:"15px",
        marginBottom:theme.spacing(1),
        
        [theme.breakpoints.down("sm")]:{
            // whiteSpace:"normal",
            display:"flex",
            // width:"95vw",
            width:"90vw",
            whiteSpace:"wrap",
            // lineHeight:1.85
            // width:"60vw"
        }

    }))

    const SubscribeButton = styled(Button)(({theme})=>({
        backgroundColor:"#F0900A",
        color:"#fff",
        textTransform:"capitalize",
        padding:"0.95rem 1.25rem",
        fontSize:"16px",
        
    }))

    const CustomFacebookIcon = styled(FacebookIcon)(({theme})=>({
        color:"#666",
        cursor:"pointer",
        fontSize:"20px",
        "&:hover":{
            fill:"#fff",
            transition:"all 0.3s ease-in-out"
        }
    }))

    const CustomTwitterIcon = styled(TwitterIcon)(({theme})=>({
        color:"#666",
        cursor:"pointer",
        fontSize:"20px",
        "&:hover":{
            fill:"#fff",
            transition:"all 0.3s ease-in-out"
        }
    }))

    const CustomInstagramIcon = styled(InstagramIcon)(({theme})=>({
        color:"#666",
        cursor:"pointer",
        fontSize:"20px",
        "&:hover":{
            color:"#fff",
            transition:"all 0.3s ease-in-out"
        }
    }))

    const CustomLinkedInIcon = styled(LinkedInIcon)(({theme})=>({
        color:"#666",
        cursor:"pointer",
        fontSize:"20px",
        "&:hover":{
            color:"#fff",
            transition:"all 0.3s ease-in-out"
        }
    }))
    const footer_featured_link = [
        {
            path:"/about", display:"About us"
        },
        {
            path:"/client", display:"Testimonials"
        },
        {
            path:"/services", display:"Terms of Service"
        },
        {
            path:"/", display:"Privacy",
        },
        {
            path:"/contact", display:"Contact Us"
        }
    ]

    const about_desc=[`Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live \n the blind texts.`]
    
    const handleClick = ()=>{
        window.scrollTo(0,0)
    }

    return(
        <Box sx={{backgroundColor:"#3b3b3b", padding:"120px",
                    [theme.breakpoints.down("sm")]:{
                        display:"flex",
                        alignItems:"center",
                        flexDirection:"column"
                    }}}>
            <CustomBox>
                <Box sx={{mb:9,
                          [theme.breakpoints.down("sm")]:{
                            display:"flex",
                            alignItems:"center",
                            justifyContent:"center",
                            flexDirection:"column",
                          }  }}>
                    <Typography sx={{color:"#fff", textTransform:"uppercase", fontSize:"16px", mb:2, fontWeight:"semi-bold", lineHeight:1.5,
                                         [theme.breakpoints.down("sm")]:{
                                            ml:theme.spacing(-5)
                                            }}}>About us</Typography>
                    {
                        about_desc.map((item)=>(
                            <FooterLink >{item}</FooterLink>
                        ))
                    }
                    
                </Box>
                <Box sx={{mt:1,
                [theme.breakpoints.down("sm")]:{
                        textAlign:"left",
                        mb:theme.spacing(7)
                        
                            }}}>
                    <Typography sx={{color:"#fff", textTransform:"uppercase", fontSize:"16px", mb:2, fontWeight:"semi-bold",
                                    [theme.breakpoints.down("sm")]:{
                                        
                                    }
                                    }}>Features</Typography>
                    {
                        footer_featured_link.map((item)=>(
                           <Link style={{textDecoration:"none"}} onClick={()=>(item.path)}> <Typography  onClick={handleClick()}sx={{lineHeight:1.65, color:"#A9A9A9",mt:1,cursor:"pointer",
                                            "&:hover":{
                                                color:"#fff",
                                                transition:"all 0.3s ease-in-out"
                                            } }}>{item.display}</Typography></Link>
                                                            ))
                                                        }
                   
                </Box>
                <Box sx={{mb:2,
                          [theme.breakpoints.down("sm")]:{
                            display:"flex",
                            alignItems:"center",
                            flexDirection:"column",
                            mb:8
                          }  }}>
                    <Typography sx={{color:"#fff", textTransform:"uppercase", fontWeight:"semi-bold", mb:2, fontSize:"16px",whiteSpace:"nowrap",
                                      [theme.breakpoints.down("sm")]:{
                                        fontSize:"14px"
                                      }  }}>Subscribe to newsletter</Typography>
                    
                    <Box sx={{mb:3, display:"flex", margin:"auto",
                              [theme.breakpoints.down("sm")]:{
                                display:"flex",
                                alignItems:"center",
                                justifyContent:"center"
                              }  }}>
                    <TextField  sx={{backgroundColor:"#fff", borderColor:"#DEEDE7", borderRadius:"3px",
                                [theme.breakpoints.down("sm")]:{
                                    width:"50vw"
                                },
                                "&::placeholder":{
                                color:"#666"
                                }}}placeholder="Enter Email"/>
                    <SubscribeButton>Subscribe</SubscribeButton>
                    </Box>
                    <Box sx={{mt:3,
                              [theme.breakpoints.down("sm")]:{
                                pt:4
                              }  }}>
                        <Typography sx={{color:"#fff", textTransform:"uppercase", fontSize:"16px"}}>Follow us</Typography>
                        <Box sx={{mt:2, display:"flex",gap:"20px"}}>
                            <CustomFacebookIcon />
                            <CustomTwitterIcon />
                            <CustomInstagramIcon />
                            <CustomLinkedInIcon />
                        </Box>
                    </Box>
                </Box>
            </CustomBox>

            <Box sx={{display:"flex", alignItems:"center", justifyContent:"center",mt:8,  borderTop:"0.5px solid #414948"}}>
                <Typography  sx={{mt:3, color:"#fff", letterSpacing:0.10,
                                   [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"nowrap"
                                   } }}>Copyright@{new Date().getFullYear()} All rights reserved</Typography>
            </Box>
        </Box>
    )
}

export default Footer