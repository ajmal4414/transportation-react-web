import React from 'react';
import {Box, Container, Typography, Grid, useMediaQuery} from '@mui/material';
import {styled} from '@mui/system';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick';
import client1 from '../../../assets/staff1.webp';
import client2 from '../../../assets/staff2.webp';
import client3 from '../../../assets/staff3.webp';
import {useTheme} from '@mui/material/styles'
const Client = ()=>{

    const theme = useTheme()
    const isMobile =useMediaQuery(theme.breakpoints.down("md"))

    const ClientImage = styled("img")(({theme})=>({
        width:"6rem",
        borderRadius:"50%",
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        marginTop:theme.spacing(4),
        
    }))


    const client_data = [ {
            id:1,
            img:client1,
            name:"ricky fisher",
            desc:`" The Big Oxmox advised her \n not to do so, because there \n were thousands of bad \n Commas, wild Question \n Marks and devious Semikoli, \n but the Little Blind Text didn’t \n listen. She packed her seven \n versalia, put her initial into \n the belt
                and made herself on \n the way."`,
        },
        {
            id:2,
            img:client2,
            name:"ken davis",
            desc:`"Even the all-powerful \n Pointing has no control about \n the blind texts it is an almost \n unorthographic life One day \n however a small line of blind \n text by the name of Lorem \n Ipsum decided to leave for the \n far World of Grammar."`,
        },
        {
            id:3,
            img:client3,
            name:"melissa griffin",
            desc:`"A small river named Duden \n flows by their place and \n supplies it with the necessary \n regelialia. It is a \n paradisematic country, in \n which roasted parts of \n sentences fly into your \n mouth."`,
        },
        {
            id:4,
            img:client1,
            name:"robert steward",
            desc:`"Far far away, behind the \n word mountains, far from the \n countries Vokalia and \n Consonantia, there live the \n blind texts. Separated they \n live in Bookmarksgrove right \n at the coast of the Semantics, \n a large language ocean."`,
        }

]


    const settings ={
        dots: true,
        infinite: true,
        speed: 3000,
        slidesToShow: isMobile ? 1 :3,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        className:"center",
        // centerMode:true,
        // centerPadding:"60px",
        initialSlide:0,
        responsive:[
            {
                breakpoint:1024,
                settings:{
                    slidesToShow:2,
                    slidesToScroll:3,
                    // centerMode:false,
                    infinite:true,
                    dots:true
                }
            },
            {
                breakpoint:768,
                settings:{
                    slidesToShow:2,
                    slidesToScroll:1,
                }
            },
            {
                breakpoint:600,
                settings:{
                    slidesToShow:2,
                    slidesToScroll:2,
                    centerMode:true,
                    // infinite:true
                    // initialSlide:2
                    centerPadding:"20px"
                }
            },
            {
                breakpoint:480,
                settings:{
                    slidesToShow:1,
                    slidesToScroll:1,
                    centerMode:true,
                    centerPadding:"10px"
                }
            },
            {
                breakpoint:400,
                settings:{
                    slidesToShow:1,
                    slidesToScroll:1

                }
            }
        ]
      
    }

    return(
        <Box sx={{backgroundColor:"#fff", padding:"40px"}}>
            <Box sx={{display:"flex", justifyContent:"center", mt:2, alignItems:"center", textAlign:"center"
                       }}>
                <Typography sx={{fontSize:"44px", fontFamily:"sans-serif", fontWeight:600, color:"#FFA500", textTransform:"uppercase", fontWeight:"400"}}>happy clients</Typography>
            </Box>
            <Box sx={{mt:4, mx:"auto", maxWidth:"1200px", "&. slick-slider":{
                width:"100%",
                overflow:"hidden"
            },
            "& .slick-list":{
                margin: {xs:"0 -10px", sm:"0 -15px"},
                padding:"10px 0"
            },
            "& .slick-track":{
                display:"flex",
                alignItems:"stretch"
            },
            "& .slick-slide":{
                height:"auto",
                "& > div":{
                    height:"100%"
                }
            }
            }}>
            <Slider {...settings}>
            {
                client_data.map((item)=>(
                    <div className="slider-container" key={item.id}> 
                    <Box sx={{backgroundColor:"#FFF", px:2, margin:theme.spacing(4,2),display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
                    textAlign:"center", height:"auto"
                    }}>
                  
                    <Typography sx={{whiteSpace:"pre-line",fontFamily:"Times New Roman", fontSize:{xs:"15px", sm:"17px",md:"18px"}, textAlign:"center", flexGrow:1, fontStyle:"italic"}}>{item.desc}</Typography>
                   
                    <ClientImage src={item.img} alt={item.name}/>
                    <Typography sx={{color:"#000", textTransform:"uppercase", fontFamily:"serif", mt:2, fontWeight:"400", fontSize:{xs:"14px", sm:"16px"}}}>{item.name}</Typography> </Box>

                    </div>
                
               
                ))
            } </Slider>
               
            </Box>
        </Box>
    )
}


export default Client