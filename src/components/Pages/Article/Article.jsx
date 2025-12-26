import React from 'react';
import {Box, Container, Typography} from '@mui/material';
import {styled} from '@mui/system';
import img1 from '../../../assets/work1.jpg';
import img2 from '../../../assets/welcome2.jpg';
import {useTheme} from '@mui/material/styles';
import Button from '@mui/material/Button'

const Article =()=>{

    const theme = useTheme()

    const ArticleBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        alignItems:"stretch",
        margin:theme.spacing(2,0,2,0),
        padding:theme.spacing(4),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            margin:theme.spacing(0,3,0,-7)
            
        }
     
    }))

    const ArticleImage = styled("img")(({theme})=>({
        width:"9rem",
        height:"6rem",
        objectFit:"cover",
        borderRadius:"4px",
      
    }))


    const CustomButton = styled(Button)(({theme})=>({
        color:"#FFA500",
        backgroundColor:"transparent",
        borderColor:"transparent",
        textTransform:"capitalize",
        margin:theme.spacing(0,3,0,-1),
        fontSize:"16px",
        fontWeight:"500",
        cursor:"pointer",
        "&:hover":{
            color:"#B77B15"
        }

    }))

    const data = [
        {
            id:1,
            img:img1,
            date:"Apr 19 2019",
            title:"Knowing the Difference Is Key to \n Effective Logistics",
            desc:"Far far away, behind the word mountains, far from \n the countries Vokalia and Consonantia, there live \n the blind texts"
        },
        {
            id:2,
            img:img2,
            date:"Apr 19 2019",
            title:"Knowing the Difference Is Key to \n Effective Logistics",
            desc:"Far far away, behind the word mountains, far from \n the countries Vokalia and Consonantia, there live \n the blind texts"
        }
    ]

    return(
        <Box sx={{backgroundColor:"#fff", padding:"40px"}}>

            <Typography sx={{mb:5, fontFamily:"sans-serif", color:"#FFA500",fontSize:"42px", textTransform:"uppercase", textAlign:"center", fontWeight:500,
                            [theme.breakpoints.down("sm")]:{
                                fontSize:"24px",
                                fontWeight:"semibold"
                            }}}>articles</Typography>
           <ArticleBox>
            {data.map((item,id)=>(
                <Box sx={{display:"flex",  gap:theme.spacing(3)}} key={id}>
              
            
               <ArticleImage src={item.img} alt={item.title} />
               <Box sx={{flexDirection:"column"}}>
                <Typography sx={{color:"#808080", fontSize:"16px"}}>{item.date}</Typography>
                <Typography sx={{fontSize:"20px", color:"#000", my:1, textTransform:"uppercase", fontFamily:"sans-serif", fontWeight:"500",whiteSpace:"pre-line",
                                [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal",
                                    width:"45vw",
                                    fontSize:"18px"
                                },
                            
                                }}>{item.title}</Typography>
                <Typography sx={{color:"#808080", fontSize:"16px",whiteSpace:"pre-line",
                                [theme.breakpoints.down("sm")]:{
                                    whiteSpace:"normal",
                                    width:"autoFit"
                                }}}>{item.desc}</Typography>
                <CustomButton>Readmore</CustomButton>
                </Box>
            
               
               
                
            </Box>
            ))}
            </ArticleBox>
        </Box>
    )
}


export default Article;