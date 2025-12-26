import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import welcome1 from '../../assets/welcome1.jpg';
import welcome2 from '../../assets/welcome2.jpg';
import welcome3 from '../../assets/welcome3.jpg';
import {useTheme} from '@mui/material/styles';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick'
const CustomCard = ()=>{

    const theme = useTheme()
    
        const settings = {
            dots:true,
            infinite:true,
            speed:600,
            slidesToShow:3,
            slidesToScroll:1,
            responsive:[
                {
                breakpoint:768,
                settings:{
                    slidesToShow:1,
                    slidesToScroll:1,
                    centerMode:true,
                    centerPadding:"40px",
                },
                },
                {
                breakpoint:600,
                settings:{
                    slidesToShow:1,
                    slidesToScroll:1,
                    centerMode:true,
                    centerPadding:"400"
                    },
                },
                {
                breakpoint:480,
                settings: {
                    slidesToShow:1,
                    slidesToScroll:1,
                    centerMode:true,
                    centerPadding:"20px"
                }
            }

            ]

        }
    
    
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
        [theme.breakpoints.down("sm")]:{
            height:"14rem",
            width:"85vw",
            

        },
        "&:hover":{
            transform:"translateY(-7px)",
            transition:"transform 0.3s ease-in-out",
            boxShadow:"5px 3px 4px rgba(0,0,0,0.2)"
        }
    
    }))




    return (


        <Box sx={{ width:"85%"  ,
        // margin:"0 auto",
                    textAlign:"center", display:"flex",alignItems:"center",
                    justifyContent:"space-around",margin:theme.spacing(5,0,10,2),gap:theme.spacing(6),
                    [theme.breakpoints.down("sm")]:{
                        display:"flex",
                        flexDirection:"column",
                        alignItems:"center",
                        margin:theme.spacing(0,5,10,-3.5)
                    }
              
        // "& .slick-dots":{
        //     display:"block !important",
        //     bottom:"-25px"
        // },
        // "& .slick-dots li button:before":{
        //     fontSize:"12px",
        //     color:"#FF9933",
        //     opacity:0.5
        // },
        // "& .slick-dots li.slick-active button:before":{
        //     color:"##DF910C",
        //     opacity:1
        // },

        // "& .slick-list":{
        //     margin: theme.spacing(0,4.5)
        // },

        // "& .slick-slide":{
        //     padding:theme.spacing(0,-1)
        // },
    
        
        }}>
{/* <Slider {...settings}> */}
{
    welcome_data.map((item,id)=>(
        <Box sx={{ 
             [theme.breakpoints.down("sm")]:{
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center",
                    flexDirection:"column",
                    columnGap:theme.spacing(2)
                },}} key={id}>
        <Box>
            <WelcomeCardImage src={item.img} alt={item.title} />
        </Box>
        <Box sx={{my:3}}>
            <Typography variant="body2" sx={{textAlign:"center", color:"#FF9933", fontSize:"20px", 
                            textTransform:"uppercase", fontWeight:600, lineHeight:"", fontFamily:""}}>
            {item.title}
            </Typography>
            <Typography sx={{whiteSpace:"pre-line", fontSize:"16px",textAlign:"center", my:1, color:"#808080",
                            [theme.breakpoints.down("sm")]:{
                                whiteSpace:"normal"
                            }}}>
            {item.text}
            </Typography>
        </Box>
    </Box>
    ))
}
{/* // </Slider> */}
</Box>
)
}

export default CustomCard