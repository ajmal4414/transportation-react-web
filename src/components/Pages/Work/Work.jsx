import React from 'react';
import {Box, Typography} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import {styled} from '@mui/material'
import work1 from '../../../assets/work1.jpg';
import {useTheme} from '@mui/material/styles'
const Work = ()=>{

    const theme = useTheme()

    const WorkBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        gap:theme.spacing(1),
        alignItems:"center",
        margin:theme.spacing(0,6,0,6),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            // alignItems:"center",
            textAlign:"left",
            columnGap:theme.spacing(2)
        }
    }));

    const WorkImage = styled("img")(({theme})=>({
        width:"35rem", 
        height:"35rem",
        objectFit:"cover",
        [theme.breakpoints.down("sm")]:{
            width:"22rem",
            height:"auto",
            objectFit:"cover",
            margin:theme.spacing(2,0,2,0)
            // position:"relative",
            // bottom:"0px"
        }
    }))

    const work_content = [ 
        {
            id:1,
            icon:<CheckIcon style={{color:"#FFA500"}}/>,
            title:"Cargo Express",
        },
        {
            id:2,
            icon:<CheckIcon style={{color:"#FFA500"}}/>,
            title:"Secure Services",
        },
        {
            id:3,
            icon:<CheckIcon style={{color:"#FFA500"}}/>,
            title:"Secure Warehousing",
        },
        {
            id:4,
            icon:<CheckIcon style={{color:"#FFA500"}}/>,
            title:"Cost Savings",
        },
        {
            id:5,
            icon:<CheckIcon style={{color:"#FFA500"}}/>,
            title:"proven by great companies"
        }

]

    const work_data = [
        
        `A small river named Duden flows by their place \n and supplies it with the necessary regelialia. It is \n a paradisematic country, in which roasted parts \n of sentences fly into your mouth.`
        
    ]
    return(
        <Box sx={{backgroundColor:"#fff", padding:"40px"}}>
        <WorkBox>
            <Box>
                <Typography sx={{color:"#000",fontSize:"28px", textTransform:"uppercase", my:1, fontWeight:"500"}}>Why us</Typography>
                <Typography sx={{color:"#FFA500", fontSize:"24px", textTransform:"uppercase", fontWeight:"300",
                                   [theme.breakpoints.down("sm")]:{
                                    fontSize:"22px",
                                    whiteSpace:"normal"
                                   } }}>we work quick and efficently!</Typography>
                {
                    work_data.map((item)=>(
                        <Typography sx={{whiteSpace:"pre-line", color:"#808080", my:1, fontSize:"15px",
                                          [theme.breakpoints.down("sm")]:{
                                            whiteSpace:"normal",
                                            width:"75vw"
                                          }  }}>{item}</Typography>
                    ))
                }
                
                {
                    work_content.map((item)=>(
                        <Box sx={{pt:0.4}}>
                      
                        <Box sx={{display:"flex", columnGap:"10px", my:1}}>
                        {item.icon}
                        <Typography sx={{color:"#808080"}}>
                            {item.title}
                        </Typography></Box></Box>
                      
                    ))
                }
               
                    
               
            </Box>
            <Box sx={{
                    
            }}>
                <WorkImage src={work1} style={{}} alt="" />
            </Box>
        </WorkBox>
        </Box>
    )
}


export default Work