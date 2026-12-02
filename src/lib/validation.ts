import { z } from "zod";

export const signUpSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Аты-жөніңізді толық жазыңыз.")
    .max(80, "Аты-жөні тым ұзын."),
  school: z
    .string()
    .trim()
    .min(2, "Мектебіңіздің атауын жазыңыз.")
    .max(120, "Мектеп атауы тым ұзын."),
  grade: z
    .string()
    .trim()
    .min(1, "Сыныбыңызды таңдаңыз.")
    .max(10, "Сынып атауы тым ұзын."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Электрондық пошта дұрыс емес."),
  password: z
    .string()
    .min(6, "Құпия сөз кемінде 6 таңбадан тұруы керек.")
    .max(72, "Құпия сөз тым ұзын."),
});

export const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Электрондық пошта дұрыс емес."),
  password: z.string().min(1, "Құпия сөзді енгізіңіз."),
});

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Аты-жөніңізді толық жазыңыз.")
    .max(80, "Аты-жөні тым ұзын."),
  school: z
    .string()
    .trim()
    .min(2, "Мектебіңіздің атауын жазыңыз.")
    .max(120, "Мектеп атауы тым ұзын."),
  grade: z
    .string()
    .trim()
    .min(1, "Сыныбыңызды таңдаңыз.")
    .max(10, "Сынып атауы тым ұзын."),
});

export const submissionSchema = z.object({
  taskSlug: z
    .string()
    .trim()
    .min(2, "Тапсырма табылмады.")
    .max(80, "Тапсырма атауы дұрыс емес."),
  photoPath: z
    .string()
    .min(3, "Фотосуретті жүктеңіз.")
    .max(300, "Файл жолы тым ұзын."),
  note: z
    .string()
    .trim()
    .max(500, "Түсініктеме 500 таңбадан аспауы керек.")
    .optional(),
});
