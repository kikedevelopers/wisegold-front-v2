import { Box, Button, Link, Stack, Typography } from "@mui/material";
import TextField from "@component/TextField";
import Wrapper from "../components/Wrapper";
import BrandLogo from "../components/BrandLogo";
import Footer from "../components/Footer";
import { useSignIn } from "./hooks/useSignIn";
import Form from "@component/Form";
import InputPassword from "@component/TextField/components/InputPassword";
import { useNavigate } from "react-router";
import { SIGNUP_PATH } from "@/routes/constants";

const SignIn = () => {
    const navigate = useNavigate()
    const { control, errors, handleSignIn, waitAuthUser, rememberAccount, handleAnotherAccount } = useSignIn()
    const hasRememberAccount = !!rememberAccount

    const goToForgetPassword = () => {
        console.log("Navigate to Forget Password")
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <>
            <Form onSubmit={handleSignIn} >
                <Wrapper>
                    <BrandLogo />
                    <Box mt={6} >
                        <Typography variant="body1" textAlign={"center"} fontWeight={"600"} >
                            Log in to your account on the WiseGold platform.
                        </Typography>
                    </Box>
                    <Stack spacing={2} mt={6} >
                        {hasRememberAccount ?
                            <Stack>
                                <Typography textAlign={"center"} fontWeight={"500"} variant="body1" >
                                    {rememberAccount?.email}
                                </Typography>
                                <Typography textAlign={"center"} variant="body2" >
                                    {formatDate(rememberAccount?.createdAt)}
                                </Typography>
                            </Stack>
                            :
                            <TextField
                                autoFocus
                                isControlled
                                controllerName="email"
                                control={control}
                                label="Enter email"
                                type="email"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />
                        }

                        <InputPassword
                            isControlled
                            controllerName="password"
                            control={control}
                            label="Password"
                            error={!!errors.password}
                            helperText={errors.password?.message}
                            slotProps={{
                                htmlInput: {
                                    autoComplete: "new-password"
                                }
                            }}
                        />
                    </Stack>
                    <Stack mt={6} >
                        <Stack gap={2} >
                            <Button variant="authPrimary" type="submit" disabled={waitAuthUser} >
                                Sign In
                            </Button>
                            {hasRememberAccount && (
                                <Button variant="text" onClick={() => handleAnotherAccount()} >
                                    Use another account
                                </Button>
                            )}
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" my={6} >
                            <Link onClick={() => navigate(SIGNUP_PATH)} sx={{ cursor: 'pointer' }} >
                                Not registered? <Box component="span" fontWeight={"bold"} >Create an account.</Box>
                            </Link>
                            <Link fontWeight={"bold"} onClick={() => goToForgetPassword()} sx={{ cursor: 'pointer' }} >
                                Forgot your password?
                            </Link>
                        </Stack>
                    </Stack>
                    <Footer />
                </Wrapper>
            </Form>
        </>
    );
};

export default SignIn;
