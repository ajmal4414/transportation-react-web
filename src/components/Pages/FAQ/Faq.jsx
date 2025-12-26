import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import ForumIcon from '@mui/icons-material/Forum';
import {useTheme} from '@mui/material/styles';
const Faq = ()=>{

    const theme = useTheme()

    const FaqBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-around",
        alignItems:"stretch",
        flexWrap:"wrap",
        margin:"0 auto",
        width:"90%"
    }))

   const FaqContentBox = styled(Box)(({theme})=>({
        display:"flex",
        flexDirection:"column",
        columnGap:"40px",
        marginTop:theme.spacing(6)
    }))

    const CustomForumIcon = styled(ForumIcon)(({theme})=>({
        fontSize:"24px",
        color:"#FFA500",
        marginTop:theme.spacing(0.5)
    }))

    const Divider = styled("div")(({theme})=>({
        width:"100%",
        padding:"none",
        marginRight:"rem",
        height:"0.1px",
        backgroundColor:"#DEDEDE",
        marginTop:theme.spacing(13)
    }))


    const faq_content =[
        {
            id:1,
            question:"Can I accept both Paypal and Stripe?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        },
        {
            id:2,
            question:"Where are you from?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        },
        {
            id:3,
            question:"What available is refund period?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts"
        },
        {
            id:4,
            question:"What is your opening time?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        },
        {
            id:5,
            question:"Can I accept both Paypal and Stripe?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        },
        {
            id:6,
            question:"Can I accept both Paypal and Stripe?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        },
        {
            id:7,
            question:"What available is refund period?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts"
        },
        {
            id:8,
            question:"What available is refund period?",
            text:"Far far away, behind the word mountains, far from the countries Vokalia \n and Consonantia, there live the blind texts."
        }
    ]

    return(
        <Box sx={{padding:"40px",backgroundColor:"#fff"}}>
            <Box sx={{display:"flex",justifyContent:"center", alignItems:"center"}}><Typography variant="h1" sx={{color:"#FFA200", fontFamily:"Arial", textAlign:"center", fontSize:"42px", fontWeight:500, mt:8, textTransform:"uppercase",
                        [theme.breakpoints.down("sm")]:{
                            fontSize:"22px"
                        }}}>frequently ask questions</Typography></Box>
       
     
            <FaqBox>
            {faq_content.map((item,id)=>(
                <FaqContentBox key={id}>
                <Box sx={{display:"flex", gap:theme.spacing(1.4)}}> <CustomForumIcon/><Typography sx={{color:"#000", fontSize:"22px",fontWeight:540, textTransform:"uppercase",
                            [theme.breakpoints.down("sm")]:{
                                fontSize:"22px", textAlign:"left"
                            }}}>{item.question}</Typography></Box>
                   
                    <Typography sx={{whiteSpace:"pre-line", mt:2, color:"#808080",
                                      [theme.breakpoints.down("sm")]:{
                                        whiteSpace:"normal",
                                        width:"auto"
                                      }  }}>{item.text}</Typography>
                </FaqContentBox>
            ))}
 
        </FaqBox>

        <Divider/>
   
        </Box>
    )
}



export default Faq