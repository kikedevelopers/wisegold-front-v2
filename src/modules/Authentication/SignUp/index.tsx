import { Box, Button, Link, Stack, Typography } from "@mui/material";
import TextField from "@component/TextField";
import Wrapper from "../components/Wrapper";
import BrandLogo from "../components/BrandLogo";
import Footer from "../components/Footer";
import { useSignUp } from "./hooks/useSignUp";
import Form from "@component/Form";
import InputPassword from "@component/TextField/components/InputPassword";
import { useNavigate } from "react-router";
import { SIGNIN_PATH } from "@/routes/constants";
import Lottie from "lottie-react";
import successAnimation from "@/styles/animations/success_animation.json";
import PasswordRulesValidator from "../components/PasswordRulesValidator";

const SignUp = () => {
    const navigate = useNavigate()
    const { control, errors, handleSignUp, password, repeatPassword, showSuccessMessage, isLoading } = useSignUp()

    return (
        <>
            <Form onSubmit={handleSignUp}>
                <Wrapper>
                    <BrandLogo />

                    {showSuccessMessage ? (
                        <Stack mt={4} alignItems="center" >
                            <Box>
                                <Lottie
                                    animationData={successAnimation}
                                    loop={false}
                                    style={{
                                        width: 220,
                                        height: 220,
                                    }}
                                />
                            </Box>
                            <Typography variant="body1" textAlign="center" fontWeight="500">
                                We've sent you an email with a verification link. Please verify your account to continue.
                            </Typography>
                            <Box mt={2} mb={6} >
                                <Button variant="authPrimary" onClick={() => navigate(SIGNIN_PATH)} >
                                    Go to Sign In
                                </Button>
                            </Box>
                        </Stack>
                    ) : (
                        <>
                            <Box mt={4}>
                                <Typography variant="body1" textAlign="center" fontWeight="600">
                                    Create your account on the WiseGold platform.
                                </Typography>
                            </Box>
                            <Stack spacing={2} mt={4}>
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
                                <InputPassword
                                    isControlled
                                    controllerName="repeat_password"
                                    control={control}
                                    label="Repeat password"
                                    error={!!errors.repeat_password}
                                    helperText={errors.repeat_password?.message}
                                    slotProps={{
                                        htmlInput: {
                                            autoComplete: "new-password"
                                        }
                                    }}
                                />
                                {password.length >= 1 && (
                                    <PasswordRulesValidator password={password} repeatPassword={repeatPassword} />
                                )}
                            </Stack>
                        </>
                    )}

                    {!showSuccessMessage && (
                        <Stack mt={4}>
                            <Button variant="authPrimary" type="submit" disabled={isLoading}>
                                {isLoading ? "Creating account..." : "Sign Up"}
                            </Button>
                            <Stack direction="row" justifyContent="center" my={3}>
                                <Link onClick={() => navigate(SIGNIN_PATH)} sx={{ cursor: 'pointer' }}>
                                    Already registered? <Box component="span" fontWeight="bold">Go to Sign In</Box>
                                </Link>
                            </Stack>
                        </Stack>
                    )}
                    <Footer />
                </Wrapper>
            </Form>
        </>
    )
}

export default SignUp
