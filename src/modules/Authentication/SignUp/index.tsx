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

const SignUp = () => {
    const navigate = useNavigate()
    const { control, errors, handleSignUp, password, showSuccessMessage, isLoading } = useSignUp()


    return (
        <>
            <Form onSubmit={handleSignUp}>
                <Wrapper>
                    <BrandLogo />

                    {showSuccessMessage ? (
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
                                Your account has been created successfully!
                            </Typography>
                            <Button variant="authPrimary" onClick={() => navigate(SIGNIN_PATH)}>
                                Go to Sign In
                            </Button>
                        </Stack>
                    ) : (
                        <>
                            <Box mt={6}>
                                <Typography variant="body1" textAlign="center" fontWeight="600">
                                    Create your account on the WiseGold platform.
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
                                    <Stack spacing={0.5} mt={1}>
                                        <Typography variant="caption" color={password.length >= 8 ? "success.main" : "text.secondary"}>
                                            {password.length >= 8 ? "✓" : "○"} At least 8 characters
                                        </Typography>
                                        <Typography variant="caption" color={/[A-Z]/.test(password) ? "success.main" : "text.secondary"}>
                                            {/[A-Z]/.test(password) ? "✓" : "○"} At least one uppercase letter
                                        </Typography>
                                        <Typography variant="caption" color={/[0-9]/.test(password) ? "success.main" : "text.secondary"}>
                                            {/[0-9]/.test(password) ? "✓" : "○"} At least one number
                                        </Typography>
                                    </Stack>
                                )}
                            </Stack>
                        </>
                    )}

                    {!showSuccessMessage && (
                        <Stack mt={6}>
                            <Button variant="authPrimary" type="submit" disabled={isLoading}>
                                {isLoading ? "Creating account..." : "Sign Up"}
                            </Button>
                            <Stack direction="row" justifyContent="center" my={6}>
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
