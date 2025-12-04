Dude listen carefully I have a Home.tsx file and its code has reached to around 1258 lines, So Right now I want to divide it in chunks, Right now its a long code and directly imported into "page.tsx", into a server component, So I want the exact same design but divided into chunks let me explain to you the entire folder structure : 

1). Target all the sections that are currently in Home.tsx, so we have "6" sections in home page which are listed below : 
" Hero section 

   Introduction
   Experience Lavita
   Premium Experience
   Testimonials
   Get In Touch"

These are coverig a viewport height, So I want to divide them into each file maintaining thei optimization and Animation, :

So inside "@/components/pages/home/", Create multiple page like "testimonals", "hero.tsx", etc and each file will consist the code of each section, and dont make extra folders and files, like "lib/carousals" etc, In lib folder if you want to keep "types/types.ts" than thats fine, and then require all of these 6 sections the correct way in "app/page.tsx" which is a serverside file 