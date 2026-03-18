import { Box, Stack, TextField, Typography } from "@mui/material"
import { useEffect, useState } from "react"
import { Controller, type Control, type FieldValues, type Path } from "react-hook-form"
import dayjs from "dayjs"
import timezone from "dayjs/plugin/timezone"
import utc from "dayjs/plugin/utc"
import { useIpInfo, type IpInfo } from "./hooks/useIpInfo"

dayjs.extend(utc)
dayjs.extend(timezone)

interface SignatureInputProps<T extends FieldValues> {
    control: Control<T>
    signatureFieldName: Path<T>
    ipFieldName: Path<T>
    signatureError?: string
    ipError?: string
    onIpLoaded?: (ipInfo: IpInfo) => void
}

const NY_TIMEZONE = "America/New_York"
const DATE_FORMAT = "MMMM D, YYYY [at] HH:mm:ss"

const SignatureInput = <T extends FieldValues>({
    control,
    signatureFieldName,
    ipFieldName,
    signatureError,
    ipError,
    onIpLoaded,
}: SignatureInputProps<T>) => {
    const { ipInfo, isLoading: isLoadingIp } = useIpInfo()
    const [currentTime, setCurrentTime] = useState<string>("")

    useEffect(() => {
        if (ipInfo && onIpLoaded) {
            onIpLoaded(ipInfo)
        }
    }, [ipInfo, onIpLoaded])

    useEffect(() => {
        const updateTime = () => {
            const nyTime = dayjs().tz(NY_TIMEZONE).format(DATE_FORMAT)
            setCurrentTime(`${nyTime} NY/United States`)
        }

        updateTime()
        const interval = setInterval(updateTime, 1000)

        return () => clearInterval(interval)
    }, [])

    return (
        <Stack spacing={1} alignItems="center">
            <Controller
                name={signatureFieldName}
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        variant="standard"
                        placeholder="Type your full name to sign"
                        error={!!signatureError}
                        helperText={signatureError}
                        sx={{
                            width: 350,
                            "& .MuiInput-input": {
                                textAlign: "center",
                                fontStyle: "italic",
                                fontSize: "1.1rem",
                                "&::placeholder": {
                                    fontSize: ".8rem",
                                }
                            },
                        }}
                        inputProps={{
                            "aria-label": "Digital signature",
                        }}
                    />
                )}
            />

            <IpFieldController
                control={control}
                ipFieldName={ipFieldName}
                ipInfo={ipInfo}
            />

            {ipError && (
                <Typography variant="caption" color="error">
                    {ipError}
                </Typography>
            )}

            <Stack alignItems="center" sx={{ mt: 1, "& span": { lineHeight: 1.3 } }}>
                <Typography variant="caption" color="text.secondary">
                    {isLoadingIp ? "Loading IP..." : ipInfo?.ip || "IP not available"}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    {ipInfo?.country || ""}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                    {currentTime}
                </Typography>
            </Stack>
        </Stack>
    )
}

interface IpFieldControllerProps<T extends FieldValues> {
    control: Control<T>
    ipFieldName: Path<T>
    ipInfo: IpInfo | undefined
}

const IpFieldController = <T extends FieldValues>({
    control,
    ipFieldName,
    ipInfo,
}: IpFieldControllerProps<T>) => {
    return (
        <Controller
            name={ipFieldName}
            control={control}
            render={({ field }) => (
                <IpHiddenInput value={field.value} onChange={field.onChange} ipInfo={ipInfo} />
            )}
        />
    )
}

interface IpHiddenInputProps {
    value: string
    onChange: (value: string) => void
    ipInfo: IpInfo | undefined
}

const IpHiddenInput = ({ value, onChange, ipInfo }: IpHiddenInputProps) => {
    useEffect(() => {
        if (ipInfo?.ip && value !== ipInfo.ip) {
            onChange(ipInfo.ip)
        }
    }, [ipInfo?.ip, value, onChange])

    return (
        <Box sx={{ display: "none" }}>
            <input type="hidden" value={value} readOnly />
        </Box>
    )
}

export default SignatureInput
