import wisegoldLogo from '@/assets/wisegold-logo2.svg';
import { Box } from '@mui/material';

const CompanyLogo = () => {
    return (
        <Box width={210} height={40} display="flex" alignItems="center" >
            <Box
                component="img"
                src={wisegoldLogo}
                alt="company-logo"
                sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'left center'
                }}
            />
        </Box>
    );
};

export default CompanyLogo;