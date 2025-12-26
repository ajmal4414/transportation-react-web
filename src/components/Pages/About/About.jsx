import React,{useEffect, useRef} from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import aboutImage from '../../../assets/about.jpg';
import CountUp from 'react-countup';
import {useTheme} from '@mui/material/styles'
const About = ()=>{

    const theme = useTheme()

    const AboutImage = styled("img")(({theme})=>({
        width:"90%",
        [theme.breakpoints.down("sm")]:{
            width:"100%"
        }
    }))

    const CustomBox = styled(Box)(({theme})=>({
        display:"flex",
        width:"85%",
        justifyContent:"space-around",
        margin:"0 auto",
        alignItems:"center",
        marginTop:theme.spacing(5),
        padding:"40px",
        [theme.breakpoints.down("sm")]:{
            // display:"flex",
            // justifyContent:"space-around",
            gap:theme.spacing(2),
            display:"grid",
            gridTemplateColumns:"repeat(2, 1fr)"
        }
    }))


    const about_content = [
        {
            id:1,
            count:"50",
            suffix:"+",
            
            desc:"years of experience"
        },
        {
            id:2,
            count:"300",
            suffix:"+",
            desc:"companies"
        },
        {
            id:3,
            count:"108",
            suffix:"+",
            desc:"covered countries"
        },
        {
            id:4,
            count:"1500",
            suffix:"+",
            desc:"couriers"
        }
    ]

    const countersRef= useRef([])

    useEffect(()=>{
        const observer = new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                if (entry.isInterecting){

                }
            });
        },
        {threshold: 0.5}
    )

    countersRef.current.forEach((counter)=>{
        if (counter) observer.observe(counter)
    })
    return ()=> observer.disconnect()
        },[])

    const about_sub_content = [`Far far away, behind the word mountains, far from the countries Vokalia and \n Consonantia, there live the blind texts.`]
    return(
        <Box sx={{padding:"40px", backgroundColor:"#FFF"}}>
        <Box sx={{display:"flex", alignItems:"center", textAlign:"center",flexDirection:"column",
                    [theme.breakpoints.down("sm")]:{
                        display:"flex",
                        alignItems:"center",
                        flexDirection:"column"
                    }
                    }}>
            <Typography variant="h1" sx={{mt:8,color:"#FFA500", fontSize:"42px", fontFamily:"verdana", textTransform:"uppercase", fontWeight:500,
                                          [theme.breakpoints.down("sm")]:{
                                            fontSize:"28px"
                                          }  
                                        }}>About us</Typography>

            {
                about_sub_content.map((item)=>(
                    <Typography sx={{my:2, whiteSpace:"pre-line", fontSize:"16px", color:"#666", lineHeight:1.75,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal"
                                    }}}>{item}</Typography>
                ))
            }
            
        </Box>
        
            <Box sx={{ display:"flex", alignItems:"center",  mt:10,justifyContent:"center",
                        [theme.breakpoints.down("sm")]:{
                        
                        }
                        }}> <AboutImage style={{width:"90%"}} src={aboutImage} alt="" /></Box>
          
            <CustomBox>
            {
                about_content.map((item,id)=>(
                    <Box key={id}
                        sx={{[theme.breakpoints.down("sm")]:{
                            display:"flex",
                            alignItems:"center",
                            justifyContent:"center",
                            flexDirection:"column",
                            margin:"0 auto",
                            
                        }}}
                        ref={el=> countersRef.current[id] = el}>
                        <Typography sx={{color:"#FFA200",fontFamily:"Arial", fontSize:"64px", fontWeight:"500",
                                        [theme.breakpoints.down("sm")]:{
                                            fontSize:"32px",
                                            
                                            

                                          
                                        }
                                        }}>
                        <CountUp 
                        end={item.count}
                        suffix={item.suffix || ""}
                        duration={25}
                        delay={0.5}
                        separator={item.id === 4 ? "," : ""}
                        />
                        </Typography>
                        <div style={{height:"4px", width:"50px", backgroundColor:"#ccc", margin:"0 auto"}}/>
                        <Typography sx={{color:"#808080", textAlign:"center", my:2, textTransform:"capitalize",whiteSpace:"nowrap",
                                        [theme.breakpoints.down("sm")]:{
                                            textAlign:"center"
                                        }}}>{item.desc}</Typography>                  
                </Box>
                ))
            }
                

            </CustomBox>
            </Box>
     
        

    )
}


export default About