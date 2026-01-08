import { Box, Button, Link, Stack, Typography } from "@mui/material";
import TextField from "@component/TextField";
import Wrapper from "../components/Wrapper";
import BrandLogo from "../components/BrandLogo";
import Footer from "../components/Footer";
import { useSignIn } from "./hooks/useSignIn";
import Form from "@component/Form";
import InputPassword from "@component/TextField/components/InputPassword";
import { useNavigate } from "react-router";
import { SIGNUP_PATH, FORGOT_PASSWORD_PATH } from "@/routes/constants";
import dayjs from "dayjs";
import Alert from "@component/Alert";

const SignIn = () => {
    const navigate = useNavigate()
    const { control, errors, handleSignIn, waitAuthUser, rememberedAccount, handleUseAnotherAccount, errorMessage } = useSignIn()

    const hasRememberAccount = !!rememberedAccount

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
                                <Typography textAlign={"center"} fontWeight={"500"} variant="body1" color={"text.primary"} >
                                    {rememberedAccount?.email}
                                </Typography>
                                <Typography textAlign={"center"} variant="body2" fontSize={".8rem"} color={"text.secondary"} >
                                    Last login: {dayjs(rememberedAccount?.createdAt).format("YYYY-MM-DD, HH:mm A")}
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

                        {errorMessage && (
                            <Alert severity="error" >
                                {errorMessage}
                            </Alert>
                        )}
                    </Stack>
                    <Stack mt={6} >
                        <Stack gap={2} >
                            <Button variant="authPrimary" type="submit" loading={waitAuthUser} >
                                Sign In
                            </Button>
                            {hasRememberAccount && (
                                <Button variant="text" onClick={() => handleUseAnotherAccount()} >
                                    Use another account
                                </Button>
                            )}
                        </Stack>
                        <Stack direction="row" justifyContent="space-between" my={6} >
                            <Link onClick={() => navigate(SIGNUP_PATH)} sx={{ cursor: 'pointer' }} >
                                Not registered? <Box component="span" fontWeight={"bold"} >Create an account.</Box>
                            </Link>
                            <Link fontWeight={"bold"} onClick={() => navigate(FORGOT_PASSWORD_PATH)} sx={{ cursor: 'pointer' }} >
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
