import { Box, Button, Link, Stack, Typography } from "@mui/material";
import TextField from "@component/TextField";
import Wrapper from "../components/Wrapper";
import BrandLogo from "../components/BrandLogo";
import Footer from "../components/Footer";
import { useForgotPassword } from "./hooks/useForgotPassword";
import Form from "@component/Form";
import { useNavigate } from "react-router";
import { SIGNIN_PATH } from "@/routes/constants";

const ForgotPassword = () => {
    const navigate = useNavigate()
    const { control, errors, handleForgotPassword, isLoading, isSuccess } = useForgotPassword()

    return (
        <>
            <Form onSubmit={handleForgotPassword}>
                <Wrapper>
                    <BrandLogo />

                    {isSuccess ? (
                        <Stack mt={6} alignItems="center" spacing={3}>
                            <Box
                                sx={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: "50%",
                                    backgroundColor: "#4CAF50",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}
                            >
                                <Typography variant="h4" color="white">✓</Typography>
                            </Box>
                            <Typography variant="body1" textAlign="center" fontWeight="500">
                                Recovery instructions have been sent to your email.
                            </Typography>
                            <Button variant="authPrimary" onClick={() => navigate(SIGNIN_PATH)}>
                                Go to Sign In
                            </Button>
                        </Stack>
                    ) : (
                        <>
                            <Box mt={6}>
                                <Typography variant="body1" textAlign="center" fontWeight="600">
                                    Enter your email address to recover your password.
                                </Typography>
                            </Box>
                            <Stack spacing={2} mt={6}>
                                <TextField
                                    autoFocus
                                    isControlled
                                    controllerName="email"
                                    control={control}
                                    label="Email"
                                    type="email"
                                    error={!!errors.email}
                                    helperText={errors.email?.message}
                                />
                            </Stack>
                        </>
                    )}

                    {!isSuccess && (
                        <Stack mt={6}>
                            <Button variant="authPrimary" type="submit" disabled={isLoading}>
                                {isLoading ? "Sending..." : "Recover Password"}
                            </Button>
                            <Stack direction="row" justifyContent="center" my={6}>
                                <Link onClick={() => navigate(SIGNIN_PATH)} sx={{ cursor: 'pointer' }}>
                                    Remember your password? <Box component="span" fontWeight="bold">Go to Sign In.</Box>
                                </Link>
                            </Stack>
                        </Stack>
                    )}
                    <Footer />
                </Wrapper>
            </Form>
        </>
    );
};

export default ForgotPassword;
