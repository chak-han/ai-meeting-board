FROM eclipse-temurin:21-jdk AS builder
WORKDIR /app
COPY . .
RUN ./gradlew bootJar --no-daemon

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=builder /app/build/libs/api-0.0.1-SNAPSHOT.jar app.jar
USER 1000
CMD ["java", "-jar", "app.jar"]
