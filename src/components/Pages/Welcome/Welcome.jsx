import React from 'react';
import {Box, Typography} from '@mui/material';
import {Button} from '@mui/material';
import {useTheme} from '@mui/material/styles';
import {styled} from '@mui/system';
import CustomCard from '../../CustomCard/CustomCard';
import Card from '../../Card/Card';
const Welcome = ()=>{

    const theme = useTheme()



    const welcome_title = [`choose your quality delivery \n of your cargo`]
    const welcome_sub_content= [`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est magni \n perferendis fugit modi similique, suscipit, deserunt a iure.`]
    
    const Title = styled(Typography)(({theme})=>({
        fontSize:"29px",
        color:"#fff",
        textTransform:"uppercase",
        whiteSpace:"pre-line",
        marginTop:theme.spacing(5),
        fontFamily:"verdana",
        fontWeight:"500 !important",
        lineHeight:1.2,
        [theme.breakpoints.down("sm")]:{
            whiteSpace:"normal",
            margin:theme.spacing(-4),
            flexWrap:"wrap"
        }
        
        

    }))

    const TrackInput = styled("input")(({theme})=>({
        width:"25vw",
        padding:theme.spacing(2.5),
        borderRadius:"4px",
        fontSize:"16px",
        border:"1px solid #E0FFF6",
        "&::placeholder":{
            fontSize:"16px",

        },
        [theme.breakpoints.down("sm")]:{
            width:"13rem",
            padding:theme.spacing(1,2.5),
            height:"40px"
        }
    }))

    const TrackButton = styled(Button)(({theme})=>({
        backgroundColor:"#DF910C",
        color:"#fff",
        padding:"0.975rem 1.65rem",
        fontSize:"16px",
        margin:theme.spacing(0,0,0,1),
        textTransform:"capitalize",
        whiteSpace:"nowrap",
        [theme.breakpoints.down("sm")]:{
            padding:"0.95rem 3.2rem",
        
        
            margin:theme.spacing(0,0,1,0.2)

        },
        "&:hover":{
            backgroundColor:"#B77B15"
        }
    }))


    return(
<>
        <Box sx={{background:"linear-gradient(to right, #007bff, #00c4ff)", minHeight:"90vh", marginBottom:"",
                   [theme.breakpoints.down("sm")]:{
                    height:"auto"
                   } }}>
            <Box sx={{flex:1, display:"flex", flexDirection:"column", justifyContent:"center",
                     minHeight:"90vh", padding:theme.spacing(0,10),
                      [theme.breakpoints.down("sm")]:{
                        display:"flex",
                        flexDirection:"column",
                        height:"auto"
                      }  }}>
                <Box sx={{margin:theme.spacing(-3,1,3,4),
                           [theme.breakpoints.down("sm")]:{
                            margin:theme.spacing(1,0,-3,-4)
                           } }}>
               
                {
                    welcome_title.map((item)=>(
                        <Title variant="h1">{item}</Title>
                        ))
                }
                {
                    welcome_sub_content.map((item)=>(
                        <Typography sx={{whiteSpace:"pre-line", color:"#fff", mt:2,
                                          [theme.breakpoints.down("sm")]:{
                                            
                                            margin:theme.spacing(5,0,1,-4),
                                            whiteSpace:"normal"
                                          }  }}>{item}</Typography>
                    ))
                }    
                    
                </Box>
                <Box sx={{
                    margin:theme.spacing(4,1,3,4),
                    display:"flex",               
                    [theme.breakpoints.down("sm")]:{
                        margin:theme.spacing(7,0,1,-8)
                          }  }}>
                    <TrackInput type ="text" placeholder="Enter your tracking number"/>
                    <TrackButton>Track Now</TrackButton>
                </Box>

          
            </Box>
          
        </Box>
        <Box sx={{mt:2, position:"relative",bottom:55 ,marginLeft:"105px",paddingBottom:"35px"}}>
          <CustomCard/>
          {/* <Card/> */}
          </Box>
        </>
    )
}


export default Welcome