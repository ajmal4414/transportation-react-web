import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import staff1 from '../../../assets/staff1.webp';
import staff2 from '../../../assets/staff2.webp';
import staff3 from '../../../assets/staff3.webp';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import {useTheme} from '@mui/material/styles';
const Staff = ()=>{

    const theme =useTheme()

    const CustomBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"center",
        alignItems:"stretch",
        width:"85%",
        flexWrap:"wrap",
        margin:"0 auto",
        gap:theme.spacing(4),
        rowGap:theme.spacing(1),
        padding:theme.spacing(2),
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            width:"100%",
            margin:theme.spacing(0,2,0,-1.7)
        }
        
       
    }));

    const StaffBox = styled(Box)(({theme})=>({
        marginTop:theme.spacing(6),
        border:"0.1px solid #E3DEDE",
        gap:theme.spacing(8),
        rowGap:theme.spacing(),
        maxWidth:350,
        padding:theme.spacing(3.3),
        borderRadius:"3px",
        [theme.breakpoints.down("sm")]:{
        maxWidth:"auto-fit"
        }
    }))

    const CustomFacebookIcon = styled(FacebookIcon)(({theme})=>({
        fontSize:"32px",
        color:"#FFA200",
        "&:hover":{
            fill:"#222",
            backgroundColor:"#fff",
            transition:"0.3s ease",
        },
    }));

    const CustomTwitterIcon = styled(TwitterIcon)(({theme})=>({
        fontSize:"32px",
        color:"#FFA200",
        "&:hover":{
            fill:"#222",
            backgroundColor:"#fff",
            transition:"0.3s ease",
        },
    }));

    const CustomInstagramIcon = styled(InstagramIcon)(({theme})=>({
        fontSize:"32px",
        color:"#FFA200",
        "&:hover":{
            fill:"#222",
            backgroundColor:"#fff",
            transition:"0.3s ease",
        },
    }));

    const staff_content = [
        {
            id:1,
            name:"max carlson",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts.",
            img:staff1,
            
        },
        {
            id:2,
            name:"charlotte pilat",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts",
            img:staff2,
        },
        {
            id:3,
            name:"nocole lewis",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts",
            img:staff3,
        },
        {
            id:4,
            name:"max carlson",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts.",
            img:staff1,
        },
        {
            id:5,
            name:"charlotte pilat",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts.",
            img:staff2,
        },
        {
            id:6,
            name:"nicole lewis",
            job:"co-founder",
            desc:"Far far away, behind the word \n mountains, far from the countries \n Vokalia and Consonantia, there live the \n blind texts.",
            img:staff3
        }
    ]

    const staff_sub_content = [`Far far away, behind the word mountains, far from the countries Vokalia and \n Consonantia, there live the blind texts.`]


    return(
        <Box sx={{padding:"40px", backgroundColor:"#fff"}}>
        <Box sx={{display:"flex", alignItems:"center", flexDirection:"column"}}>
            <Typography variant="h1" sx={{color:"#FFA200", fontFamily:"Arial", textAlign:"center", fontSize:"42px", fontWeight:500,mt:8, textTransform:"uppercase",
                                           [theme.breakpoints.down("sm")]:{
                                            fontSize:"28px"
                                           } }}>our staff</Typography>
            {
                staff_sub_content.map((item)=>(
                    <Typography sx={{mt:2, color:"#666", fontSize:"16px", whiteSpace:"pre-line",textAlign:"center", lineHeight:1.75,
                                    [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal"
                                    }}}>{item}</Typography>
                ))
            }    
        </Box>
        
        
            <CustomBox>
            {
                staff_content.map((item,id)=>(
                    <StaffBox sx={{}} key={id}>
                    <Box sx={{margin:"0 auto", display:"flex",alignItems:"center",}}>
                        <img style={{height:"8rem",width:"auto",borderRadius:"75px", margin:"0 auto"}} src={item.img} alt={item.name} />
                    </Box>
                    <Typography sx={{mt:2, textTransform:"uppercase", fontSize:"18px", color:"#222", fontWeight:560,textAlign:"center"}}>{item.name}</Typography>
                    <Typography sx={{my:1, fontSize:"14px", fontWeight:500, textTransform:"uppercase", 
                    // color:"#AAA7A7"
                        color:"#B6AFAF",textAlign:"center"}}>{item.job}</Typography>
                    <Box>
                        <Typography sx={{my:2, color:"#AAA7A7",fontSize:"16px",textAlign:"center",whiteSpace:"pre-line",
                                        [theme.breakpoints.down("sm")]:{
                                            whiteSpace:"normal",
                                            fontSize:"14px"
                                        }
                                        }}>{item.desc}</Typography>
                    </Box>
                    <Box sx={{display:"flex", gap:theme.spacing(1), my:1, mt:2,  alignItems:"center", justifyContent:"center"}}>
                        <CustomFacebookIcon style={{}}/>
                        <CustomTwitterIcon style={{}}/>
                        <CustomInstagramIcon style={{}}/>
                    </Box>
                </StaffBox>
                ))
            }
              
            </CustomBox>
        </Box>
    )
}



export default Staff;