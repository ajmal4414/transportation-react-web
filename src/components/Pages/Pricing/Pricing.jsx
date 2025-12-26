import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import Button from '@mui/material/Button';
import {useTheme} from '@mui/material/styles';
import CheckIcon from '@mui/icons-material/Check'
const Pricing = ()=>{

    const theme = useTheme()

    const PricingBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        width:"85%",
        margin:"0 auto",
        paddingTop:"80px",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            alignItems:"center",
            flexDirection:"column",
            margin:"0 auto",
            gap:"20px"
        }
        
    }));

    const PricingContentBox = styled(Box)(({theme})=>({
        display:"flex",
        alignItems:"stretch",
        maxWidth:350,
        flexDirection:"column",
        border:"0.2px solid #EAE6E6",
        borderRadius:"7px",
        backgroundColor:"#fff",
        padding:theme.spacing(5.4,7.7),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            padding:"auto",
            width:"250px",
            
        }
        
        
    }))

    const CustomCheckIcon = styled(CheckIcon)(({theme})=>({
        fill:"#008000",
        backgroundColor:"#fff",
        position:"relative",
        right:34,
        top:30
    }))

    const CustomBuyNowIcon = styled(Button)(({theme, buttoncolor,bgcolor})=>({
        backgroundColor: buttoncolor,
        color:"#fff",
        margin:theme.spacing(0,0,4,4),
        paddingTop:theme.spacing(),
        padding:"0.55rem 0.15rem",
        width:"60%",
        position:"relative",
        top:35,
        "&:hover":{
            backgroundColor:bgcolor
        }
        
        
    }))
    const pricing_data= [
        {
            id:1,
            plan:"basic",
            color:"#6C757D",
            backgroundColor:"#888",
            price:"$47 ",
            duration:"/ year",
            features :[
                `Officia quaerat eaque neque`,
                `Possimus aut consequuntur \n incidun`,
                `Lorem ipsum dolor sit amet`,
                `Consectetur adipisicing elit`,
                `Dolorum esse odio quas \n architecto sint`
            ],
        },
        {
            id:2,
            plan:"premium",
            color:"#FFA500",
            backgroundColor:"#B77B15",
            price:"$200 ",
            duration:"/ year",
            features:[
                `Officia quaerat eaque neque`,
                `Possimus aut consequuntur \n incidunt`,
                `Lorem ipsum dolor sit amet`,
                `Consectetur adipisicing elit`,
                `Dolorum esse odio quas \n architecto sint`
            ],
        },
        {
            id:3,
            plan:"professional",
            color:"#6C757D",
            backgroundColor:"#888",
            price:"$750",
            duration:"/ year",
            features:[
                `Officia quaerat eaque neque`,
                `Possimus aut consequuntur \n incidunt`,
                `Lorem ipsum dolor sit amet`,
                `Consectetur adipisicing elit`,
                `Dolorum esse odio quas \n architecto sin`
            ]
        }
    ]

    const pricing_sub_content = [`Far far away, behind the word mountains, far from the countries Vokalia and \n Consonantia, there live the blind texts.`]

    return(
        
        <Box sx={{padding:"40px", backgroundColor:"#F1EEE9"}}>
        <Box sx={{display:"flex", alignItems:"center", justifyContent:"center", mt:7, flexDirection:"column",
                [theme.breakpoints.down("sm")]:{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center",
                    flexDirection:"column",
                    textAlign:"center"
                }}}>
            <Typography variant="h1" sx={{textAlign:"center", fontSize:"42px", color:"#FFA200", fontFamily:"Arial", textTransform:"uppercase",
                                          [theme.breakpoints.down("sm")]:{
                                            fontSize:"28px"
                                          }  }}>pricing</Typography>
            {pricing_sub_content.map((item)=>(
                <Typography sx={{mt:2, color:"#666", fontSize:"16px", whiteSpace:"pre-line", textAlign:"center", lineHeight:1.75,
                                [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal"
                                }}}>{item}</Typography>
            ))}
            
        </Box>
        
        <PricingBox>
        {
            pricing_data.map((item,id)=>(
                
            <PricingContentBox key={id}>

            <Typography sx={{color:"#000", fontFamily:"sans-serif", textTransform:"uppercase", textAlign:"center", fontWeight:"auto", fontSize:"28px", mt:2, mb:1}}>{item.plan}</Typography>
            <Box sx={{display:"flex", alignItems:"center", justifyContent:"center", gap:theme.spacing(0.1)}}> <Typography sx={{color:"#FFA200", fontSize:"52px", fontWeight:490, my:1,mb:1,textAlign:"center",}}>{item.price}</Typography>
            <Typography sx={{color:"#666",mt:1.9}}>{item.duration}</Typography></Box>
           
                
                
                {
                    item.features.map((item)=>(
                        <Box sx={{display:"flex", flexDirection:"column",rowGap:theme.spacing()}}>
                        <CustomCheckIcon />
                        <Typography sx={{whiteSpace:"pre-line", color:"#808080",lineHeight:1.35}}>{item}</Typography>
                        </Box>
                       
                    ))
                }
          
                    
             
                
                <CustomBuyNowIcon buttoncolor={item.color} bgcolor={item.backgroundColor}>buy now</CustomBuyNowIcon>
            
            </PricingContentBox>
            ))
        }
        </PricingBox>
        </Box>
    )
}



export default Pricing;