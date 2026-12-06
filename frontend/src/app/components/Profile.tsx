import { Leaf } from "lucide-react";
import { useLanguage } from '../i18n/LanguageProvider';

const Profile = () => {
  const { translate } = useLanguage();
  return (
    <section id="o-mnie" className="bg-white px-4 py-14 sm:px-6 sm:py-20">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0 relative">
            <div className="absolute -inset-2 bg-gradient-to-br from-primary to-green-light rounded-full opacity-20 blur-xl"></div>
            <div className="relative h-52 w-52 overflow-hidden rounded-full border-4 border-primary/30 shadow-lg sm:h-64 sm:w-64">
              <img
                src="https://bartoszkrawczyk.dev/images/profile_photo.jpg"
                alt="Twoje zdjęcie profilowe"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 bg-secondary rounded-full p-4 shadow-md">
              <Leaf className="w-8 h-8 text-primary" />
            </div>
          </div>

          {/* Profile Description */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-6">
              <Leaf className="w-5 h-5 text-primary" />
              <span className="text-foreground">{translate("hello")}</span>
            </div>

            <h2 className="mb-6 text-3xl text-foreground sm:text-4xl md:text-5xl">
              {translate("bartosz")}
            </h2>

            <p className="mb-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {translate("am_backend")}
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <div className="px-4 py-2 bg-primary/10 rounded-full text-primary">
                {translate("software_developer")}
              </div>
              <div className="px-4 py-2 bg-accent/10 rounded-full text-foreground">
                {translate("plant_lover")}
              </div>
              <div className="px-4 py-2 bg-destructive/10 rounded-full text-destructive">          
                {translate("kebab_enthusiast")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
