import React from 'react';
import {Box, Typography} from '@mui/material';
import {styled} from '@mui/system';
import DirectionsBoatIcon from '@mui/icons-material/DirectionsBoat';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import AddBoxIcon from '@mui/icons-material/AddBox';
import {useTheme} from '@mui/material/styles';

const Services = ()=>{
    
    const theme = useTheme()
    const service_content = [
        {
            id:1,
            title:"Sea Freight",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<DirectionsBoatIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        },
        {
            id:2,
            title:"Air Freight",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<FlightTakeoffIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        },
        {
            id:3,
            title:"Package Forwarding",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<InventoryIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        },
        {
            id:4,
            title:"Trucking",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<LocalShippingIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        },
        {
            id:5,
            title:"Warehouse",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<WarehouseIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        },
        {
            id:6,
            title:"Delivery",
            desc:"A small river named Duden flows by \n their place and supplies it with the \n necessary regelialia.",
            icon:<AddBoxIcon style={{color:"#FFA500", fontSize:"40px"}}/>
        }
    ]


    const service_sub_content = [`Far far away, behind the word mountains, far from the countries Vokalia and \n Consonantia, there live the blind texts.`]

    const ServiceBox = styled(Box)(({theme})=>({
        display:"flex",
        justifyContent:"space-between",
        alignItems:"stretch",
        width:"85%",
        margin:"0 auto",
        columnGap:theme.spacing(4),
        rowGap:theme.spacing(4),
        padding:"40px",
        flexWrap:"wrap",
        [theme.breakpoints.down("sm")]:{
            display:"flex",
            justifyContent:"center",
            alignItems:"center",
            margin:theme.spacing(2,0,2,0)
            
        }
    }))

    return(
        <Box sx={{padding:"40px", 
        // backgroundColor:"#FDF9F2"
            backgroundColor:"#F1EEE9",
            [theme.breakpoints.down("sm")]:{
                display:"flex",
                alignItems:"center",
                flexDirection:"column"
            }
            }}>
        <Box sx={{display:"flex",alignItems:"center", textAlign:"center",flexDirection:"column",mt:6}}>
            <Typography variant="h1" sx={{mt:2, color:"#FFA500", fontSize:"42px", fontFamily:"verdana", textTransform:"uppercase", fontWeight:"500",
                                           [theme.breakpoints.down("sm")]:{
                                            fontSize:"28px"
                                           } }}>what we offer</Typography>
            {service_sub_content.map((item)=>(
                <Typography sx={{my:2, whiteSpace:"pre-line", fontSize:"16px", lineHeight:1.75, color:"#666",
                                [theme.breakpoints.down("sm")]:{
                                    width:"auto",
                                    whiteSpace:"normal"
                                }}}>{item}</Typography>
            ))}
           
        </Box>
            <ServiceBox>
            {
                service_content.map((item,id)=>(
                    <Box sx={{
                        // border:"0.25px solid #ececec",
                    border:"0.25px solid #F1EEE9",width:"250px", minHeight:"250px", minWidth:"330px", backgroundColor:"#fff", py:2,flexDirection:"column", display:"flex", justifyContent:"space-around",
                              "&:hover":{
                                borderColor:"#FFA500",
                                transition:"0.3s ease"
                              }  }}>
                        <Box sx={{mt:1,ml:4,
                                  [theme.breakpoints.down("sm")]:{
                                    mt:0
                                  }  }}>
                            {item.icon}
                        </Box>
                    <Typography sx={{color:"#000", fontSize:"22px",mt:1,ml:4, textTransform:"uppercase", fontWeight:530}}>{item.title}</Typography>
                    <Typography sx={{whiteSpace:"pre-line", mb:3, ml:4, color:"#808080",lineHeight:1.75}}>{item.desc}</Typography>
                    </Box>
                ))
            }
   
            </ServiceBox>
            </Box>
    )
}



export default Services;