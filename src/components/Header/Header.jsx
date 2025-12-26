import React from 'react';
import  {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import logoImg from '../../assets/logo.png';
import {useTheme} from '@mui/material/styles';
import {Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import {useState} from 'react';
import HomeIcon from '@mui/icons-material/Home';
import MiscelleneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import InfoIcon from '@mui/icons-material/Info';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import RateReviewIcon from '@mui/icons-material/RateReview';
import ArticleIcon from '@mui/icons-material/Article';
import ContactPageIcon from '@mui/icons-material/ContactPage';
import {useNavigate} from 'react-router-dom';
const Header =()=>{

    const navigate = useNavigate()

    const theme = useTheme()

    const [mobileMenu, setMobileMenu] = useState({right:false})

    const toggleDrawer = (anchor, open)=>(event)=>{
        if( event.type === "Keydown" && (event.type === "Tab" || event.type === "Shift")){
            return ;
        }
        setMobileMenu({...mobileMenu, [anchor]:open});
    }
    const list =(anchor)=>(
        <Box sx={{width: anchor === "top" || anchor === "bottom" ? "auto" : 250}}
        role="presentation"
        onClick={toggleDrawer(anchor, false)}
        onKeyDown={toggleDrawer(anchor,false)}>

            <List>
            {nav_title.map((item,index)=>(   
                <ListItem onClick={()=>navigate(item.path)} key={index}>
                    <ListItemButton>
                        <ListItemIcon>
                            {
                                index === 0 && <HomeIcon/>
                            }
                            {
                                index === 1 && <MiscelleneousServicesIcon/>
                            }
                            {
                                index === 2 && <InfoIcon/>
                            }
                            {
                                index === 3 && <QuestionAnswerIcon/>
                            }
                            {
                                index === 4 && <RateReviewIcon/>
                            }
                            {
                                index === 5 && <ArticleIcon/>
                            }
                            {
                                index === 6 && <ContactPageIcon/>
                            }
                        </ListItemIcon>
                        <ListItemText  primary={item.display}/>
                    </ListItemButton>
                </ListItem>))}
             
            </List>
        </Box>
    )

    const nav_title = [
        {
            path:"/", display:"Home"
        },
        {
            path:"/services", display:"Services"
        },
        {
            path:"/about", display:"About Us"
        },
        {
            path:"/work", display:"Why Us"
        },
        {
            path:"/client", display:"Testimonials"
        },
        {
            path:"/article", display:"Blog"
        },
        {
            path:"/contact", display:"Contact"
        }
    
    ]

    const CustomBox =styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-between",
        margin:"auto",
        width:"90%",
        [theme.breakpoints.down("md")]:{
            width:"100%",
            margin:theme.spacing(0,2,0,2)
        }
        

    }))

    const NavBarLogo = styled("img")(({theme})=>({
        height:"auto",
        width:"100px",
        [theme.breakpoints.down("sm")]:{
            margin:theme.spacing(0,0,0,-2)
        }
    }))

    const CustomMenuIcon = styled(MenuIcon)(({theme})=>({
        display:"none",
        [theme.breakpoints.down("sm")]:{
            display:"block",
            // margin:theme.spacing(-6,7,4,39),
            margin:theme.spacing(-6,0,1,35),
            fontSize:"32px"
          
        }
    }))

    const NavBarLink = styled(Typography)(({theme})=>({
        fontSize:"16px",
        color:"#000",
        fontFamily:"sans-serif",
        fontWeight:500,
        cursor:"pointer",
        "&:hover":{
            color:"#FF780A"
        },
        [theme.breakpoints.down("md")]:{
            display:"none"
        }
    }))

    return(
        <Box sx={{padding:"50px",backgroundColor:"#fff", marginLeft:"-24px", marginBottom:"-24px"}}>
            <CustomBox>
         
            <Box>
                
                <Box>
                    <NavBarLogo src={logoImg} style={{}} alt=""/>
                    <CustomMenuIcon onClick={toggleDrawer("right",true)}/>
                    <Drawer anchor={"right"}
                            open={mobileMenu["right"]}
                            onClose={toggleDrawer("right", false)}>
                        {list("right")}
                    </Drawer>
                </Box>
                

           
                </Box>
                <Box sx={{display:"flex", gap:theme.spacing(5)}}>
                {
                    nav_title.map((item)=>(
                        <NavBarLink  onClick={()=>navigate(item.path)}>{item.display}</NavBarLink>
                    ))
                }
                    
                </Box>
            </CustomBox>
        </Box>
    )
}


export default Header